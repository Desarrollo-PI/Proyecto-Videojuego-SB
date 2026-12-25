import React, { Suspense } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  useLocation,
} from 'react-router-dom'
import ProtectedRouter from './ProtectedRouter'
import Loader from '../game/pages/layout/Loader'
import { isTouch } from '../utils/is-touch'

const LayoutLevel = React.lazy(() => import('../game/pages/layout/LayoutLevel'))
const LayoutMain = React.lazy(() => import('../game/pages/layout/LayoutMain'))
const LoginPage = React.lazy(() => import('../game/pages/login/LoginPage'))
const RegisterPage = React.lazy(
  () => import('../game/pages/register/RegisterPage')
)
const ProfilePage = React.lazy(
  () => import('../game/pages/profile/ProfilePage')
)
const LevelRouter = React.lazy(
  () => import('../game/pages/levelRouter/LevelRouter')
)
const LevelOnePage = React.lazy(
  () => import('../game/pages/levelOne/LevelOnePage')
)
const LevelTwoPage = React.lazy(
  () => import('../game/pages/levelTwo/LevelTwoPage')
)
const LevelThreePage = React.lazy(
  () => import('../game/pages/levelThree/LevelThreePage')
)
const LevelFourPage = React.lazy(
  () => import('../game/pages/levelFour/LevelFourPage')
)

/** Each level starts from zero, also when it comes right after another one. */
const Level = () => {
  const { pathname } = useLocation()

  // Without a keyboard there is no way to play, or to leave the level.
  if (isTouch()) return <Navigate replace to="/level-router" />
  return <LayoutLevel key={pathname} />
}

const GameRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader hasText />}>
        <Routes>
          <Route path="/" element={<LayoutMain />}>
            <Route path="/" element={<Navigate replace to="/login" />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/profile"
              element={
                <ProtectedRouter>
                  <ProfilePage />
                </ProtectedRouter>
              }
            />
            <Route
              path="/level-router"
              element={
                <ProtectedRouter>
                  <LevelRouter />
                </ProtectedRouter>
              }
            />
          </Route>
          <Route path="/level" element={<Level />}>
            <Route path="" element={<Navigate replace to="/level-router" />} />
            <Route
              path="one"
              element={
                <ProtectedRouter>
                  <LevelOnePage />
                </ProtectedRouter>
              }
            />
            <Route
              path="two"
              element={
                <ProtectedRouter>
                  <LevelTwoPage />
                </ProtectedRouter>
              }
            />
            <Route
              path="three"
              element={
                <ProtectedRouter>
                  <LevelThreePage />
                </ProtectedRouter>
              }
            />
            <Route
              path="four"
              element={
                <ProtectedRouter>
                  <LevelFourPage />
                </ProtectedRouter>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default GameRouter
