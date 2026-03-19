interface Props {
  className?: string
  /** 'full' muestra wordmark + símbolo, 'mark' solo el símbolo, 'wordmark' solo el texto */
  variant?: 'full' | 'mark' | 'wordmark'
  color?: string
}

export default function SinagLogo({
  className = '',
  variant = 'full',
  color = 'currentColor',
}: Props) {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Sinag"
      >
        {/* Símbolo: línea vertical + diagonal derecha + base horizontal — inspirado en el icono del logotipo */}
        <line x1="20" y1="8" x2="20" y2="32" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="20" y1="32" x2="32" y2="20" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="10" y1="32" x2="32" y2="32" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'wordmark') {
    return (
      <svg
        viewBox="0 0 120 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Sinag"
      >
        <text
          x="0"
          y="22"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="3"
          fill={color}
        >
          SINAG
        </text>
      </svg>
    )
  }

  // variant === 'full'
  return (
    <svg
      viewBox="0 0 200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sinag"
    >
      {/* Wordmark */}
      <text
        x="0"
        y="34"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="28"
        letterSpacing="4"
        fill={color}
      >
        SINAG
      </text>
      {/* Símbolo a la derecha */}
      <line x1="162" y1="10" x2="162" y2="34" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="162" y1="34" x2="178" y2="18" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="150" y1="34" x2="178" y2="34" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
