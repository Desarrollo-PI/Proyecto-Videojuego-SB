import { newUser } from './new-user.js'

// The progress of a guest stays in the browser. The session ends with the tab,
// like the one of Firebase, and the progress is there for the next time.
const PROGRESS = 'hogwarts-guest'
const SESSION = 'hogwarts-guest-session'
const LEVELS = 4

const newGuest = () => ({
  ...newUser({ uid: 'guest', name: 'Invitado', email: '', hogwartsHouse: 0 }),
  isGuest: true,
  // A guest comes to see the game, so every level is open.
  level: LEVELS,
})

const read = (storage, key) => {
  try {
    return JSON.parse(storage().getItem(key))
  } catch {
    return null
  }
}

const write = (storage, key, value) => {
  try {
    storage().setItem(key, JSON.stringify(value))
  } catch {
    // Without storage the guest can play, but the progress is not saved.
  }
}

const local = () => window.localStorage
const session = () => window.sessionStorage

/** Opens the session of the guest, with the progress of the last time. */
export const openGuestSession = () => {
  write(session, SESSION, true)
  return { ...newGuest(), ...read(local, PROGRESS) }
}

/** The guest of this tab, or null. It keeps the session after a reload. */
export const currentGuest = () =>
  read(session, SESSION) ? openGuestSession() : null

export const saveGuest = (user) => write(local, PROGRESS, user)

export const closeGuestSession = () => write(session, SESSION, false)
