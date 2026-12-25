import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight, FaLock } from 'react-icons/fa'
import { GiOpenTreasureChest } from 'react-icons/gi'
import { useMusic } from '../../../providers/music/MusicProvider'
import { useAuth } from '../../../providers/auth/AuthProvider'
import LevelPreview from './LevelPreview'
import LockView from './LockView'
import { levels } from './levels'
import { isTouch } from '../../../utils/is-touch'

const SWIPE = 40

const LevelRouterPage = () => {
  const navigate = useNavigate()
  const { handleSound } = useMusic()
  const { user } = useAuth()
  const [index, setIndex] = useState(user.isGuest ? 0 : user.level - 1 || 0)

  const touchX = useRef(0)
  const stage = useRef(null)
  const shown = useRef(index)

  const level = levels[index]
  const isLocked = (i) => user.level < i + 1
  const found = Object.values(user[level.collectibles] ?? {})

  const move = (step) =>
    setIndex((i) => (i + step + levels.length) % levels.length)

  const play = () => {
    if (isLocked(index) || isTouch()) return
    handleSound([], ['mainTheme'])
    navigate(level.path)
  }

  // The new level comes in from the side it was asked from.
  useEffect(() => {
    const side = Math.sign(index - shown.current)
    const jump = Math.abs(index - shown.current) === levels.length - 1
    shown.current = index
    if (!side || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    stage.current.animate(
      [
        { translate: `${(jump ? -side : side) * 160}px 0`, opacity: 0 },
        { translate: '0 0', opacity: 1 },
      ],
      { duration: 450, easing: 'ease-out' }
    )
  }, [index])

  const onTouchStart = (event) => {
    touchX.current = event.touches[0].clientX
  }

  const onTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchX.current
    if (Math.abs(distance) > SWIPE) move(distance < 0 ? 1 : -1)
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
      // A focused button already answers to Enter.
      if (event.key === 'Enter' && event.target === document.body) play()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className="level-selector-container">
      <div className="level-name" aria-live="polite">
        <h2>{level.name}</h2>
        <h3>{level.place}</h3>
      </div>
      <div className="level-stage">
        <button
          className="level-arrow"
          aria-label="Nivel anterior"
          onClick={() => move(-1)}
        >
          <FaChevronLeft size={36} />
        </button>
        <div
          ref={stage}
          className="level-view"
          onClick={play}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {isLocked(index) ? <LockView /> : <LevelPreview index={index} />}
        </div>
        <button
          className="level-arrow"
          aria-label="Nivel siguiente"
          onClick={() => move(1)}
        >
          <FaChevronRight size={36} />
        </button>
      </div>
      <div className="level-tabs">
        {levels.map(({ path, name, place }, i) => (
          <button
            key={path}
            className="level-tab"
            title={place}
            aria-label={`${name}, ${place}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          >
            <span>{isLocked(i) ? <FaLock size={16} /> : i + 1}</span>
          </button>
        ))}
      </div>
      <div className="level-play">
        {isTouch() ? (
          <p className="level-computer">Se juega en computador</p>
        ) : (
          <button
            className="play-button"
            onClick={play}
            disabled={isLocked(index)}
          >
            {isLocked(index) ? 'BLOQUEADO' : 'JUGAR'}
          </button>
        )}
        <div className="level-found" title="Objetos encontrados">
          <GiOpenTreasureChest size={34} />
          {found.filter(Boolean).length} / 5
        </div>
      </div>
    </div>
  )
}

export default LevelRouterPage
