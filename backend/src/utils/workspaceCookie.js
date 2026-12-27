import crypto from 'node:crypto'
import { env } from '../config/env.js'

const cookieName = 'meterline_workspace'
export const getWorkspaceCookieName = () => cookieName

const sign = (value) => crypto.createHmac('sha256', env.workspaceSecret).update(value).digest('base64url')
export const encodeWorkspaceCookie = (workspaceId) => `${workspaceId}.${sign(workspaceId)}`
export const verifyWorkspaceCookie = (value) => {
  if (!value || typeof value !== 'string') return null
  const separator = value.lastIndexOf('.')
  if (separator < 1) return null
  const workspaceId = value.slice(0, separator)
  const signature = value.slice(separator + 1)
  const expected = sign(workspaceId)
  const supplied = Buffer.from(signature)
  const actual = Buffer.from(expected)
  if (supplied.length !== actual.length || !crypto.timingSafeEqual(supplied, actual)) return null
  return workspaceId
}
