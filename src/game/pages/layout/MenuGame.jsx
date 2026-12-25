import React, { useEffect } from 'react'
import { useMusic } from '../../../providers/music/MusicProvider'

const MenuGame = ({
  isOpenMenu,
  isOpenControls,
  isLevelOver,
  handleExit,
  toggleMenu,
  toggleControls,
}) => {
  const { isPlaying, mute, unmute } = useMusic()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape' || isLevelOver) return
      // From the controls, Escape goes back to the pause menu.
      if (isOpenControls) toggleControls()
      else toggleMenu()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLevelOver, isOpenControls])

  if (!isOpenMenu || isOpenControls) return null

  return (
    <div className="menu-container">
      <div className="menu">
        <h2>Menú de Pausa</h2>
        <div className="menu-body">
          <button className="main" onClick={toggleMenu}>
            Continuar
          </button>
          <button onClick={toggleControls}>Controles</button>
          <button onClick={isPlaying ? mute : unmute}>
            Sonido {isPlaying ? 'activado' : 'apagado'}
          </button>
          <button onClick={handleExit}>Volver al menú</button>
        </div>
      </div>
    </div>
  )
}

export default MenuGame
