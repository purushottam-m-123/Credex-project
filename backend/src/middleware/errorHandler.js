export const notFoundHandler = (req, res) => res.status(404).json({ success: false, message: 'Route not found', requestId: req.requestId })
export const errorHandler = (error, req, res, next) => {
  const status = error.status || 500
  if (status >= 500) console.error(JSON.stringify({ requestId: req.requestId, message: error.message }))
  res.status(status).json({
    success: false,
    code: error.code || 'INTERNAL_ERROR',
    message: status >= 500 ? 'An unexpected error occurred.' : error.message,
    ...(error.details ? { details: error.details } : {}),
    requestId: req.requestId,
  })
}
