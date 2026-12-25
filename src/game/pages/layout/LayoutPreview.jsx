import React from 'react'
import { Suspense } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import Loader from './Loader'

import LightsEnvironment from '../../globals/LightsEnvironment'
import { Html } from '@react-three/drei'

function FixedCamera({ position, lookAt, near = 1, center = 0 }) {
  const { camera, size } = useThree()

  // On a narrow screen the camera goes back until the sides fit. The numbers
  // come from measuring the widest level during a whole turn.
  const sides = Math.pow((0.94 * size.height) / size.width, 0.62)
  const zoom = Math.max(near, sides)
  camera.position.set(...position.map((value) => value * zoom))
  camera.lookAt(...lookAt)
  camera.translateY(center * camera.position.length())

  return null
}

const LayoutPreview = ({
  positionCamara,
  lookAt,
  near,
  center,
  positionDirectionalLight,
  intensityDirectionalLight,
  intensityAmbientLight,
  children,
}) => {
  const previewLightsProps = {
    positionDirectionalLight,
    intensityDirectionalLight,
    intensityAmbientLight,
  }

  return (
    <Canvas dpr={[1, 1.5]}>
      <FixedCamera
        position={positionCamara}
        lookAt={lookAt}
        near={near}
        center={center}
      />
      <Suspense
        fallback={
          <Html>
            <Loader />
          </Html>
        }
      >
        <LightsEnvironment {...previewLightsProps} />
        {children}
      </Suspense>
    </Canvas>
  )
}

export default LayoutPreview
