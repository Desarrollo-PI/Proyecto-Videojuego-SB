import React, { useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import LayoutPreview from '../layout/LayoutPreview'
import LevelOnePreview from '../levelOne/LevelOnePreview'
import LevelTwoPreview from '../levelTwo/LevelTwoPreview'
import LevelThreePreview from '../levelThree/LevelThreePreview'
import LevelFourPreview from '../levelFour/LevelFourPreview'
import { levels } from './levels'

const previews = [
  LevelOnePreview,
  LevelTwoPreview,
  LevelThreePreview,
  LevelFourPreview,
]

/** Once a level is on screen, brings the next one so the change is quick. */
const LoadNext = ({ index }) => {
  useEffect(() => {
    useGLTF.preload(levels[(index + 1) % levels.length].model)
  }, [index])
  return null
}

const LevelPreview = ({ index }) => {
  const Preview = previews[index]

  return (
    <LayoutPreview
      positionCamara={levels[index].camera}
      lookAt={[0, 0, 0]}
      positionDirectionalLight={[20, 10, 0]}
      intensityDirectionalLight={2}
      intensityAmbientLight={1.2}
    >
      <Preview key={index} />
      <LoadNext index={index} />
    </LayoutPreview>
  )
}

export default LevelPreview
