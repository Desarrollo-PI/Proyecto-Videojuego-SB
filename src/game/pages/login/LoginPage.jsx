import React, { useState } from 'react'
import LoginForm from './LoginForm'
import StartMenu from './StartMenu'

import { useAuth } from '../../../providers/auth/AuthProvider'
import { useNavigate } from 'react-router-dom'
import { useMusic } from '../../../providers/music/MusicProvider'
import AlertCustom from '../layout/Alert'
import { handleErrosLogin } from '../../../utils/message-auth'
import { useAlert } from '../../../providers/alert/AlertProvider'

const LoginPage = () => {
  const { login, loginAsGuest } = useAuth()
  const navigate = useNavigate()
  const { handleSound } = useMusic()
  const { openAlert } = useAlert()
  const [withAccount, setWithAccount] = useState(false)

  const onLogin = async (email, password) => {
    login(email, password)
      .then((res) => {
        if (res.success) {
          onGoToMenuLevels()
        } else {
          console.log(res.error)
          openAlert(handleErrosLogin(res.error), 'danger')
        }
      })
      .catch((error) => {
        console.log(error)
        openAlert(handleErrosLogin(error), 'danger')
      })
  }

  const onPlayAsGuest = () => {
    loginAsGuest()
    onGoToMenuLevels()
  }

  const onGoToRegister = () => {
    navigate('/register')
  }

  const onGoToMenuLevels = async () => {
    handleSound(['mainTheme'])
    navigate('/level-router', { replace: true })
  }

  return (
    <>
      {withAccount ? (
        <LoginForm onLogin={onLogin} onBack={() => setWithAccount(false)} />
      ) : (
        <StartMenu
          onPlayAsGuest={onPlayAsGuest}
          onGoToAccount={() => setWithAccount(true)}
          onGoToRegister={onGoToRegister}
        />
      )}
      <AlertCustom />
    </>
  )
}

export default LoginPage
