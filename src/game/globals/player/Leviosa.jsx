import { RigidBody } from '@react-three/rapier'
import { useEffect, useRef } from 'react'
import { usePlayer } from '../../../providers/player/PlayerProvider'
import { useAvatar } from '../../../providers/avatar/AvatarProvider'
import { socket } from '../../../socket/socket-manager'
import { useFrame } from '@react-three/fiber'
import { PositionalAudio } from '@react-three/drei'

export default function Leviosa({ initRotation, initPosition }) {
  const leviosaBodyRef = useRef()
  const { player, setPlayer } = usePlayer()
  const { avatar } = useAvatar()

  // Without a partner the spell lifts the player who casts it, from the ground.
  useEffect(() => {
    const isFalling = Math.abs(avatar.body?.linvel().y ?? 0) > 1
    if (player.alone && !isFalling) socket.emit('hit-leviosa', { id: 1 })
  }, [])

  function hitObject(e) {
    setPlayer({ ...player, spellLeviosa: false })
  }

  useFrame((state, delta) => {
    leviosaBodyRef?.current?.setLinvel(
      {
        x: initRotation.x * 10,
        y: 0,
        z: initRotation.z * 10,
      },
      true
    )
    const desplazamiento = {
      x: Math.abs(leviosaBodyRef?.current?.translation().x - initPosition[0]),
      z: Math.abs(leviosaBodyRef?.current?.translation().z - initPosition[2]),
    }
    const desplazamientoTotal = desplazamiento.x + desplazamiento.z
    if (desplazamientoTotal > 8) {
      setPlayer({ ...player, spellLeviosa: false })
    }
  })

  return (
    <RigidBody
      type="dynamic"
      ref={leviosaBodyRef}
      position={initPosition}
      onCollisionEnter={(e) => hitObject(e)}
      name="leviosaBody"
    >
      <mesh>
        <sphereGeometry args={[0.05, 16, 8]} />
        <meshStandardMaterial color="Yellow" />
      </mesh>
    </RigidBody>
  )
}
