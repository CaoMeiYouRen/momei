import { describe, expect, it } from 'vitest'
import { isPrivateOrLoopbackIp } from './request-ip'

describe('isPrivateOrLoopbackIp', () => {
    it.each([
        '127.0.0.1',
        '10.1.2.3',
        '172.16.0.1',
        '172.31.255.255',
        '192.168.1.1',
        '169.254.169.254',
        '100.64.0.1',
        '0.0.0.0',
        '224.0.0.1',
        '::1',
        '::',
        'fc00::1',
        'fd12:3456::1',
        'fe80::1',
        '::ffff:127.0.0.1',
        'localhost',
    ])('treats %s as private/loopback', (ip) => {
        expect(isPrivateOrLoopbackIp(ip)).toBe(true)
    })

    it.each([
        '8.8.8.8',
        '1.1.1.1',
        '2001:4860:4860::8888',
        'example.com',
        '',
    ])('treats %s as public/unknown', (ip) => {
        expect(isPrivateOrLoopbackIp(ip)).toBe(false)
    })
})
