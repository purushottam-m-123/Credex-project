export const validate = (schema, property = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[property])
  if (!result.success) {
    res.status(400).json({
      success: false,
      code: 'VALIDATION_ERROR',
      message: 'Request validation failed.',
      details: result.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
      requestId: req.requestId,
    })
    return
  }
  req[property] = result.data
  next()
}
