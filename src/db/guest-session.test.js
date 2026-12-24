import {
  closeGuestSession,
  currentGuest,
  openGuestSession,
  saveGuest,
} from './guest-session'

beforeEach(() => {
  window.localStorage.clear()
  window.sessionStorage.clear()
})

test('nobody is a guest until they ask for it', () => {
  expect(currentGuest()).toBe(null)
})

test('a guest starts with every level open and nothing collected', () => {
  const guest = openGuestSession()
  expect(guest.isGuest).toBe(true)
  expect(guest.level).toBe(4)
  expect(guest.collectibles).toBe(0)
  expect(guest.lives).toBe(3)
})

test('the progress is there after a reload and in the next visit', () => {
  const guest = openGuestSession()
  saveGuest({ ...guest, collectibles: 7 })
  expect(currentGuest().collectibles).toBe(7)

  closeGuestSession()
  expect(currentGuest()).toBe(null)
  expect(openGuestSession().collectibles).toBe(7)
})

test('the guest can play when the browser does not allow storage', () => {
  const broken = () => {
    throw new Error('SecurityError')
  }
  const original = Object.getOwnPropertyDescriptor(window, 'localStorage')
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    get: broken,
  })
  try {
    const guest = openGuestSession()
    expect(() => saveGuest(guest)).not.toThrow()
    expect(guest.name).toBe('Invitado')
  } finally {
    Object.defineProperty(window, 'localStorage', original)
  }
})
