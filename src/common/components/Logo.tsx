import React, { createContext, useContext, useState } from 'react'
import '@/common/styles/logo.scss'

/* 타입 정의 */
type LogoContextType = { text: string }
type LogoProviderProps = { children: React.ReactNode; value: string }

const LogoContext = createContext<LogoContextType | undefined>(undefined)

const LogoProvider: React.FC<LogoProviderProps> = ({ children, value }) => {
  const [text] = useState<string>(value)
  return (
    <LogoContext.Provider value={{ text }}>{children}</LogoContext.Provider>
  )
}

function Logo() {
  const duration = 8000 // in ms
  const treadLength = 8.913 // from SCSS $treadLength: 1.6rem * 4 + (2 * π * 0.4rem)
  const treadFragments = 40
  const treadFragmentWidth = treadLength / treadFragments
  const backTreadArray: React.ReactNode[] = []
  const frontTreadArray: React.ReactNode[] = []

  for (let f = 0; f < treadFragments; ++f) {
    const percent = f / treadFragments
    const moveX = f * treadFragmentWidth

    backTreadArray.push(
      <LogoFragment
        key={`back-${f}`}
        delay={-duration + percent * duration}
        duration={duration}
        moveX={-moveX}
        width={treadFragmentWidth}
      />,
    )
    frontTreadArray.push(
      <LogoFragment
        key={`front-${f}`}
        delay={-duration + (percent - 0.5) * duration}
        duration={duration}
        moveX={moveX}
        width={treadFragmentWidth}
      />,
    )
  }

  return (
    <LogoProvider value="ON-WEAR">
      <div className="tot">
        <LogoLayer layerFragments={frontTreadArray} />
        <LogoLayer layerFragments={backTreadArray} ariaHidden={true} />
      </div>
    </LogoProvider>
  )
}

type LogoFragmentProps = {
  delay: number
  duration: number
  moveX: number
  width: number
}

function LogoFragment({ delay, duration, moveX, width }: LogoFragmentProps) {
  const context = useContext(LogoContext)
  if (!context)
    throw new Error('`LogoFragment` must be used within `LogoProvider`')

  const { text } = context
  const treadStyle = {
    animationDuration: `${duration}ms`,
    animationDelay: `${delay}ms`,
    width: `calc(${width}rem + 1px)`, // extra 1px for bleed
  } as React.CSSProperties

  const windowStyle = {
    transform: `translateX(${moveX}rem)`,
  } as React.CSSProperties

  return (
    <div className="tot__tread" style={treadStyle}>
      <div
        className="tot__tread-window"
        aria-hidden="true"
        data-text={text}
        style={windowStyle}
      ></div>
    </div>
  )
}

type LogoLayerProps = {
  layerFragments: React.ReactNode[]
  ariaHidden?: boolean
}

function LogoLayer({ layerFragments, ariaHidden }: LogoLayerProps) {
  const context = useContext(LogoContext)
  if (!context)
    throw new Error('`LogoLayer` must be used within `LogoProvider`')

  const { text } = context
  return (
    <div className="tot__layer" aria-hidden={ariaHidden}>
      {text}
      {layerFragments}
    </div>
  )
}

export default Logo
