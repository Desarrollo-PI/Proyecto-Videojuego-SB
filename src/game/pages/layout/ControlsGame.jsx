import React from 'react'
import { IoCaretBack } from 'react-icons/io5'

const controls = [
  { keys: ['W', 'A', 'S', 'D'], description: 'Moverte' },
  { keys: ['Ratón'], description: 'Mirar alrededor' },
  { keys: ['Espacio'], description: 'Saltar' },
  { keys: ['Shift'], description: 'Correr' },
  { keys: ['F'], description: 'Lanzar el hechizo' },
  { keys: ['P'], description: 'Cerrar un mensaje' },
  { keys: ['Esc'], description: 'Pausa' },
]

const ControlsGame = ({ isOpenControls, toggleControls, spells }) => {
  if (!isOpenControls) return null

  // Each level has its own spells, so the list comes from the game.
  const list = [
    ...controls,
    ...spells
      .filter((spell) => spell.show)
      .map(({ key, name }) => ({ keys: [key], description: name })),
  ]

  return (
    <div className="menu-container">
      <div className="control">
        <div className="control-header">
          <h2>Controles</h2>
          <button
            onClick={toggleControls}
            className="control-back"
            aria-label="Volver a la pausa"
          >
            <IoCaretBack size={35} />
          </button>
        </div>
        <div className="control-list">
          {list.map(({ keys, description }) => (
            <div key={description} className="control-item">
              <div className="control-description">{description}</div>
              <div className="control-keys">
                {keys.map((key) => (
                  <div key={key} className="control-key">
                    {key}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ControlsGame
