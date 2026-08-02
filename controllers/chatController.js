const Chat = require('../models/chat');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function validationErrors(error) {
  return Object.fromEntries(Object.entries(error.errors || {}).map(([key, value]) => [key, value.message]));
}

exports.index = catchAsync(async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  const safeQuery = escapeRegex(q);
  const filter = q ? { $or: [
    { from: { $regex: safeQuery, $options: 'i' } },
    { to: { $regex: safeQuery, $options: 'i' } },
    { message: { $regex: safeQuery, $options: 'i' } }
  ] } : {};
  const chats = await Chat.find(filter).sort({ createdAt: -1 }).limit(100).lean();
  res.render('chats/index', { chats, q, activeChat: chats[0] || null });
});

exports.newForm = (req, res) => res.render('chats/new', { values: {}, errors: {} });

exports.create = async (req, res, next) => {
  try {
    const chat = await Chat.create(req.body.chat || {});
    res.redirect(`/chats/${chat._id}`);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(422).render('chats/new', { values: req.body.chat || {}, errors: validationErrors(error) });
    }
    next(error);
  }
};

exports.show = catchAsync(async (req, res) => {
  const [activeChat, chats] = await Promise.all([
    Chat.findById(req.params.id).lean(),
    Chat.find().sort({ createdAt: -1 }).limit(100).lean()
  ]);
  if (!activeChat) throw new AppError('That conversation no longer exists.', 404);
  res.render('chats/index', { chats, q: '', activeChat });
});

exports.editForm = catchAsync(async (req, res) => {
  const chat = await Chat.findById(req.params.id).lean();
  if (!chat) throw new AppError('Message not found.', 404);
  res.render('chats/edit', { chat, errors: {} });
});

exports.update = async (req, res, next) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) throw new AppError('Message not found.', 404);
    chat.message = req.body.chat?.message;
    await chat.save();
    res.redirect(`/chats/${chat._id}`);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const chat = await Chat.findById(req.params.id).lean();
      if (!chat) return next(new AppError('Message not found.', 404));
      chat.message = req.body.chat?.message || '';
      return res.status(422).render('chats/edit', { chat, errors: validationErrors(error) });
    }
    next(error);
  }
};

exports.destroy = catchAsync(async (req, res) => {
  const chat = await Chat.findByIdAndDelete(req.params.id);
  if (!chat) throw new AppError('Message not found.', 404);
  res.redirect('/chats');
});

exports.validationErrors = validationErrors;
