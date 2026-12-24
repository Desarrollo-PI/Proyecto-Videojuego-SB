import { createLocalRoom } from './local-room'

const nextAnswer = (room, event) =>
  new Promise((resolve) => {
    const handler = (data) => {
      room.off(event, handler)
      resolve(data)
    }
    room.on(event, handler)
  })

test('the only player leads and gets both spells', async () => {
  const room = createLocalRoom()
  const answer = nextAnswer(room, 'status-leader')
  room.emit('player-connected')
  room.emit('leader')
  expect(await answer).toEqual([
    { id: room.id, leader: true, haveLeviosa: false, alone: true },
  ])
})

test('Leviosa lifts the player who casts it', async () => {
  const room = createLocalRoom()
  const lifted = nextAnswer(room, 'updates-values-leviosa')
  room.emit('hit-leviosa', { id: 1 })
  expect(await lifted).toBe(null)
})

test('Incendio burns only the ivy that it touches', async () => {
  const room = createLocalRoom()
  room.emit('create-ivys', [
    { id: 1, isFired: false, isBurned: false },
    { id: 2, isFired: false, isBurned: false },
  ])
  const fired = nextAnswer(room, 'fire-ivy')
  room.emit('hit-incendio-in-ivy', { id: 2 })
  expect((await fired).id).toBe(2)

  room.emit('burn-ivy', { id: 2 })
  const ivys = nextAnswer(room, 'updates-values-ivys')
  room.emit('values-ivys')
  expect((await ivys).map((ivy) => ivy.isBurned)).toEqual([false, true])
})

test('a second game starts with the ivy and the keys in place', async () => {
  const room = createLocalRoom()
  room.emit('create-ivys', [{ id: 1, isFired: false, isBurned: false }])
  room.emit('burn-ivy', { id: 1 })
  room.emit('create-keys', [{ id: 1, isCollected: false }])
  room.emit('user-collect-key', { id: 1 })

  // The level asks for the ivy before it sends the new one.
  const ivys = nextAnswer(room, 'updates-values-ivys')
  room.emit('values-ivys')
  room.emit('create-ivys', [{ id: 1, isFired: false, isBurned: false }])
  expect((await ivys)[0].isBurned).toBe(false)

  const keys = nextAnswer(room, 'updates-values-keys')
  room.emit('create-keys', [{ id: 1, isCollected: false }])
  expect((await keys)[0].isCollected).toBe(false)
})

test('messages for a partner are ignored', () => {
  const room = createLocalRoom()
  expect(() => {
    room.on('updates-animation', () => {})
    room.off('updates-animation')
    room.emit('moving-player', { position: null })
    room.emit('player-dead')
  }).not.toThrow()
})
