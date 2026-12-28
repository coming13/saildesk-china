'use strict'
// A high-entropy team passphrase gives independent login and encryption keys.
// No unencrypted record or encryption key is sent to the sync service.
globalThis.TeamCrypto = (() => {
  const enc = new TextEncoder(),
    dec = new TextDecoder()
  function encode(bytes) {
    let s = ''
    for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192))
    return btoa(s)
  }
  const decode = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0))
  async function unlock(password) {
    const material = await crypto.subtle.importKey('raw', enc.encode(password.trim()), 'PBKDF2', false, [
      'deriveBits',
    ])
    const keys = new Uint8Array(
      await crypto.subtle.deriveBits(
        {
          name: 'PBKDF2',
          hash: 'SHA-256',
          iterations: 600000,
          salt: enc.encode('saildesk-roller:8c29:d8b4d494-262d-40c0-8597-dde2992f3c25'),
        },
        material,
        512,
      ),
    )
    const key = await crypto.subtle.importKey('raw', keys.subarray(32), 'AES-GCM', false, [
      'encrypt',
      'decrypt',
    ])
    const proof = encode(keys.subarray(0, 32))
    keys.fill(0)
    return { proof, key }
  }
  const params = (id, iv) => ({ name: 'AES-GCM', iv, additionalData: enc.encode('saildesk-roller/v1/' + id) })
  async function seal(key, row) {
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const content = new Uint8Array(
      await crypto.subtle.encrypt(params(row.id, iv), key, enc.encode(JSON.stringify(row))),
    )
    const out = new Uint8Array(12 + content.length)
    out.set(iv)
    out.set(content, 12)
    return encode(out)
  }
  async function read(key, item) {
    const bytes = decode(item.body)
    const row = JSON.parse(
      dec.decode(
        await crypto.subtle.decrypt(params(item.id, bytes.subarray(0, 12)), key, bytes.subarray(12)),
      ),
    )
    if (row.id !== item.id || row.demo) throw Error('名单内容不符')
    return row
  }
  return { unlock, seal, read }
})()
