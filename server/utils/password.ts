import { scryptHash, scryptVerify, scryptVerifyAsync } from './crypto'

/**
 * Hash a password using scrypt
 * @param password Plaintext password
 * @returns Hashed password in format "salt:hash"
 */
export const hashPassword = (password: string): string => scryptHash(password)

/**
 * Verify a password against a hash
 * @param password Plaintext password
 * @param storedHash Hashed password in format "salt:hash"
 * @returns boolean
 */
export const verifyPassword = (password: string, storedHash: string): boolean => scryptVerify(password, storedHash)

/**
 * 异步密码校验，供未登录入口使用，避免同步 scrypt 阻塞事件循环。
 */
export const verifyPasswordAsync = (password: string, storedHash: string): Promise<boolean> =>
    scryptVerifyAsync(password, storedHash)
