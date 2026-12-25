import React, { useState } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { FaEye, FaEyeSlash } from 'react-icons/fa6'

const LoginForm = ({ onLogin, onPlayAsGuest, onGoToRegister }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin(email, password)
  }

  return (
    <div className="auth-form-container">
      <Form onSubmit={handleSubmit} className="auth-form">
        <Form.Group controlId="formBasicEmail">
          <Form.Label>EMAIL</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="formBasicPassword">
          <Form.Label>CONTRASEÑA</Form.Label>
          <InputGroup>
            <Form.Control
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password"
            />
            <InputGroup.Text>
              <div className="password-toggle">
                {showPassword ? (
                  <FaEyeSlash onClick={() => setShowPassword(!showPassword)} />
                ) : (
                  <FaEye onClick={() => setShowPassword(!showPassword)} />
                )}
              </div>
            </InputGroup.Text>
          </InputGroup>
        </Form.Group>
        <Button variant="primary" type="submit" style={{ marginTop: '30px' }}>
          INICIAR SESIÓN
        </Button>
      </Form>
      <hr />
      <h2>¿NO TIENES UNA CUENTA?</h2>
      <div className="auth-form-options">
        <Button variant="secondary" onClick={onPlayAsGuest}>
          JUGAR COMO INVITADO
        </Button>
        <Button variant="secondary" onClick={onGoToRegister}>
          REGISTRARSE
        </Button>
      </div>
    </div>
  )
}

export default LoginForm
