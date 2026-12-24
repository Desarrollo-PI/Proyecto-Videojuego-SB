// The room of a player who is alone. It gives the same answers as the server
// of Proyecto-Videojuego-SB-Sockets, without any network. What the server only
// sends to the other players has no use here, so it is ignored.

const ID = 'local'
const ANSWERS = [
  'status-leader',
  'alive-enemies',
  'updates-values-ivys',
  'fire-ivy',
  'updates-values-keys',
  'collect-key',
  'updates-values-leviosa',
]

export const createLocalRoom = () => {
  const handlers = new Map(ANSWERS.map((event) => [event, new Set()]))
  let enemies = []
  let ivys = []
  let keys = []

  // Like the network, it answers after the code that asks has finished. The data
  // is read at that moment, because a level asks before it sends its new state.
  const answer = (event, read = () => null) => {
    setTimeout(() => {
      const copy = JSON.parse(JSON.stringify(read()))
      handlers.get(event).forEach((handler) => handler(copy))
    }, 0)
  }

  const mark = (list, id, field) => {
    const item = list.find((element) => element.id === id)
    if (item) item[field] = true
    return item
  }

  const messages = {
    // Level four needs both spells. The partner has the other one, so a player
    // who is alone gets Incendio as usual and also a Leviosa for themselves.
    leader: () =>
      answer('status-leader', () => [
        { id: ID, leader: true, haveLeviosa: false, alone: true },
      ]),
    'hit-leviosa': () => answer('updates-values-leviosa'),

    'create-enemies': (initial) => (enemies = initial),
    'enemies-alive': () => answer('alive-enemies', () => enemies),
    'death-enemy': (id) => mark(enemies, id, 'dead'),

    'create-ivys': (initial) => (ivys = initial),
    'values-ivys': () => answer('updates-values-ivys', () => ivys),
    'hit-incendio-in-ivy': ({ id }) => {
      const ivy = ivys.find((element) => element.id === id)
      if (ivy) answer('fire-ivy', () => ivy)
    },
    'burn-ivy': ({ id }) => mark(ivys, id, 'isBurned'),

    'create-keys': (initial) => {
      keys = initial
      answer('updates-values-keys', () => keys)
    },
    'values-keys': () => answer('updates-values-keys', () => keys),
    'user-collect-key': ({ id }) => {
      const key = mark(keys, id, 'isCollected')
      if (key) answer('collect-key', () => key)
    },
  }

  return {
    id: ID,
    on: (event, handler) => handlers.get(event)?.add(handler),
    off: (event, handler) =>
      handler
        ? handlers.get(event)?.delete(handler)
        : handlers.get(event)?.clear(),
    emit: (event, data) => messages[event]?.(data),
  }
}
