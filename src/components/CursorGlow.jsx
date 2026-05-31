import { useEffect, useState } from 'react'

export default function CursorGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {

    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener('mousemove', move)

    return () => {
      window.removeEventListener('mousemove', move)
    }

  }, [])

  return (
    <div
      className="
        fixed
        pointer-events-none
        z-50
        w-[300px]
        h-[300px]
        rounded-full
        blur-3xl
        opacity-20
      "
      style={{
        background: 'purple',
        left: position.x - 150,
        top: position.y - 150,
      }}
    />
  )
}