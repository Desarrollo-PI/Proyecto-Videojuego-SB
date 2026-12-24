'use strict'

import socketIOClient from 'socket.io-client'
import { createLocalRoom } from './local-room'

const server = socketIOClient(
  process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000'
)
const localRoom = createLocalRoom()

let current = server
let alone = false

/** A guest plays without the server. */
export const setPlayAlone = (value) => {
  alone = value
  if (alone) server.disconnect()
  else server.connect()
}

/**
 * The connection of the game. It chooses between the server and the local room
 * when the player enters, so level four also works if the server is down.
 */
export const socket = {
  get id() {
    return current.id
  },
  on: (event, handler) => {
    server.on(event, handler)
    localRoom.on(event, handler)
  },
  off: (event, handler) => {
    if (handler) server.off(event, handler)
    else server.off(event)
    localRoom.off(event, handler)
  },
  emit: (event, data) => {
    if (event === 'player-connected') {
      current = !alone && server.connected ? server : localRoom
    }
    // Without a connection, socket.io would keep every message to send it later.
    if (current === localRoom) localRoom.emit(event, data)
    else if (server.connected) server.emit(event, data)
  },
}

export const disconnectSocket = () => {
  console.log('Disconnecting socket...')
  server.disconnect()
}
