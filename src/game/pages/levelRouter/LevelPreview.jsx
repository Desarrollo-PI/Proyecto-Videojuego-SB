import React, { useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import LayoutPreview from '../layout/LayoutPreview'
import LevelOnePreview from '../levelOne/LevelOnePreview'
import LevelTwoPreview from '../levelTwo/LevelTwoPreview'
import LevelThreePreview from '../levelThree/LevelThreePreview'
import LevelFourPreview from '../levelFour/LevelFourPreview'
import { levels } from './levels'
import { isTouch } from '../../../utils/is-touch'

const previews = [
  LevelOnePreview,
  LevelTwoPreview,
  LevelThreePreview,
  LevelFourPreview,
]

/** Once a level is on screen, brings the next one so the change is quick. */
const LoadNext = ({ index }) => {
  useEffect(() => {
    // The models weigh up to 13 MB, too much for the data plan of a phone.
    if (!isTouch()) useGLTF.preload(levels[(index + 1) % levels.length].model)
  }, [index])
  return null
}

const LevelPreview = ({ index }) => {
  const Preview = previews[index]
  const { camera, near, center } = levels[index]

  return (
    <LayoutPreview
      positionCamara={camera}
      lookAt={[0, 0, 0]}
      near={near}
      center={center}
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
