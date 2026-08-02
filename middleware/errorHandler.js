module.exports = (error, req, res, next) => {
  let status = error.status || 500;
  let message = error.message;
  if (error.name === 'CastError') { status = 404; message = 'That message could not be found.'; }
  if (status >= 500) message = 'Something went wrong on our side.';
  if (process.env.NODE_ENV !== 'test') console.error(error);
  res.status(status).render('error', { status, message });
};
