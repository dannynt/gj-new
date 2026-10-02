// Registration for the October 2026 jam has ended.
export const REGISTRATION_CLOSED = true
export const REGISTRATION_URL = import.meta.env.VITE_REGISTRATION_URL || 'https://forms.gle/2JpudemhUd1YYxNM7'
export const REGISTRATION_OPENS = '2026-09-14T00:00:00+03:00'
export const isRegistrationOpen = (now: number) => !REGISTRATION_CLOSED && now >= new Date(REGISTRATION_OPENS).getTime()
// Countdown to the first calendar day in Estonia; the opening time is not yet announced.
export const EVENT_DATE = '2026-10-09T00:00:00+03:00'
export const EVENT_END = '2026-10-12T00:00:00+03:00'
export const DISCORD_URL = 'https://discord.com/invite/Z8Hzm6s9A7'
