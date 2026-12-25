export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  const message = err.type === 'entity.parse.failed' ? 'Invalid JSON body'
    : status === 500 ? 'Internal server error' : 'Bad request';
  res.status(status).json({ message });
}
