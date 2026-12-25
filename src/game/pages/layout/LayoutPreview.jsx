import React from 'react'
import { Suspense } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import Loader from './Loader'

import LightsEnvironment from '../../globals/LightsEnvironment'
import { Html } from '@react-three/drei'

function FixedCamera({ position, lookAt }) {
  const { camera, size } = useThree()

  // On a wide screen the height is the limit, so the camera comes closer.
  const near = Math.min(1, Math.max(0.62, (0.6 * size.height) / size.width))
  camera.position.set(...position.map((value) => value * near))
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2])

  return null
}

const LayoutPreview = ({
  positionCamara,
  lookAt,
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
    <Canvas>
      <FixedCamera position={positionCamara} lookAt={lookAt} />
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
