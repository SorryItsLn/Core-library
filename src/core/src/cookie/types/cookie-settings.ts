export type CookieSettings = Partial<{
  path: string
  domain: string
  expires: string
  'max-age': number
  secure: true
  samesite: true | 'strict' | 'lax'
}>
