import React, { useEffect } from 'react'
import Header from './Header'
import FooterButtons from './FooterButtons'
import { Outlet } from 'react-router'
import { useMusic } from '../../../providers/music/MusicProvider'

const LayoutMain = () => {
  const { activeSound, handleSound } = useMusic()

  // The theme goes with every menu. The browser waits for the first click.
  useEffect(() => {
    if (!activeSound.includes('mainTheme')) handleSound(['mainTheme'])
  }, [])

  return (
    <div className="main-container">
      <Header />
      <Outlet />
      <FooterButtons />
      <div className="background-container">
        <div className="castle"></div>
      </div>
    </div>
  )
}

export default LayoutMain
