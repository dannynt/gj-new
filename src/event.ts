export const EVENT_NAME = 'UT Pro Game Jam 2027'
export const EVENT_DATES = '22–24 January 2027'

// Date-only announcements use the start of the corresponding day in Tallinn.
export const EVENT_DATE = '2027-01-22T00:00:00+02:00'
export const EVENT_END = '2027-01-25T00:00:00+02:00'
export const REGISTRATION_DAY = '2026-12-21'
export const REGISTRATION_OPENS = REGISTRATION_DAY + 'T00:00:00+02:00'
export const REGISTRATION_URL = import.meta.env.VITE_REGISTRATION_URL?.trim() || ''
export const DISCORD_URL = 'https://discord.com/invite/Z8Hzm6s9A7'

export const isRegistrationOpen = (now: number) =>
  Boolean(REGISTRATION_URL) && now >= Date.parse(REGISTRATION_OPENS) && now < Date.parse(EVENT_DATE)
