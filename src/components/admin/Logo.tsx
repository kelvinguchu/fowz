import React from 'react'

type LogoProps = {
  className?: string
}

export default function Logo({ className }: Readonly<LogoProps>) {
  return (
    <img
      src="/logo.png"
      alt="Fowz Furniture & Finishing"
      className={className}
      style={{
        display: 'block',
        width: '100%',
        maxWidth: '12rem',
        height: 'auto',
        filter: 'brightness(0) invert(1)',
      }}
    />
  )
}
