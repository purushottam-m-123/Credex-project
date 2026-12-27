import crypto from 'node:crypto'
import { encodeWorkspaceCookie, getWorkspaceCookieName, verifyWorkspaceCookie } from '../utils/workspaceCookie.js'
import { memoryRepository } from '../services/repository.service.js'

export const workspaceMiddleware = async (req, res, next) => {
  try {
    let workspaceId = verifyWorkspaceCookie(req.cookies?.[getWorkspaceCookieName()])
    if (!workspaceId) {
      workspaceId = crypto.randomUUID()
      await memoryRepository.ensureWorkspace(workspaceId)
      res.cookie(getWorkspaceCookieName(), encodeWorkspaceCookie(workspaceId), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 365 * 24 * 60 * 60 * 1000,
      })
    } else {
      await memoryRepository.ensureWorkspace(workspaceId)
    }
    req.workspaceId = workspaceId
    next()
  } catch (error) {
    next(error)
  }
}
