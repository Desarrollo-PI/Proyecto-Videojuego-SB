import React from 'react'
import { Button } from 'react-bootstrap'

const StartMenu = ({ onPlayAsGuest, onGoToAccount, onGoToRegister }) => {
  return (
    <div className="start-menu">
      <Button variant="primary" className="main" onClick={onPlayAsGuest}>
        JUGAR COMO INVITADO
      </Button>
      <Button variant="secondary" onClick={onGoToAccount}>
        INICIAR SESIÓN
      </Button>
      <Button variant="secondary" onClick={onGoToRegister}>
        CREAR CUENTA
      </Button>
    </div>
  )
}

export default StartMenu
