'use client'
import React from 'react'

export default function CircularText ({
  text = 'HIRE ME • HIRE ME • HIRE ME •',
  size = 400, // ❗ perbesar ukuran default
  radius = 300, // ❗ radius teks lebih lebar
  fontSize = 10,
  color = 'currentColor', // ❗ bikin teks inherit dari parent
  centerColor = '#f9a825',
  rotate = true
}) {
  const circlePathId = 'circlePath' + Math.random().toString(36).substring(2, 7)

  return (
    <div
      className={`relative flex items-center justify-center bg-white rounded-full ${
        rotate ? 'animate-spin-slow' : ''
      }`}
      style={{
        width: size,
        height: size,
        color // ❗ biar bisa diwarisi dari parent text
      }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        style={{ display: 'block' }}
      >
        <defs>
          <path
            id={circlePathId}
            d={`M ${size / 2},${size / 2}
                m -${radius},0
                a ${radius},${radius} 0 1,1 ${radius * 2},0
                a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>

        {/* text inherit */}
        <text
          fill='currentColor'
          fontSize={fontSize}
          fontWeight='600'
          textAnchor='middle'
        >
          <textPath href={`#${circlePathId}`} startOffset='50%'>
            {text}
          </textPath>
        </text>

        {/* lingkaran tengah */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius / 1.5}
          fill={centerColor}
        />
      </svg>
    </div>
  )
}
