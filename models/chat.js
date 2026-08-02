const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  from: { type: String, required: [true, 'Sender name is required.'], trim: true, minlength: [2, 'Use at least 2 characters.'], maxlength: 40 },
  to: { type: String, required: [true, 'Recipient name is required.'], trim: true, minlength: [2, 'Use at least 2 characters.'], maxlength: 40 },
  message: { type: String, required: [true, 'Message cannot be empty.'], trim: true, minlength: [1, 'Message cannot be empty.'], maxlength: [1000, 'Keep the message under 1000 characters.'] },
  status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'read' }
}, { timestamps: true });

chatSchema.index({ from: 'text', to: 'text', message: 'text' });
module.exports = mongoose.model('Chat', chatSchema);
