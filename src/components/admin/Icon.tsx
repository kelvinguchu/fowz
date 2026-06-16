import React from 'react'

type IconProps = {
  className?: string
}

export default function Icon({ className }: Readonly<IconProps>) {
  return (
    <img
      src="/favicon.png"
      alt="Fowz Furniture & Finishing"
      className={className}
      style={{ display: 'block', height: '20px', width: '20px', filter: 'brightness(0) invert(1)' }}
    />
  )
}
