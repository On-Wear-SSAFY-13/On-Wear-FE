/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useEffect, useRef } from 'react'

export default function MainBanner() {
  const parentRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    // 애니메이션 텍스트 너비 설정
    parentRefs.current.forEach((parent) => {
      if (parent && parent.children[0]) {
        parent.style.width = `${parent.children[0].clientWidth}px`
      }
    })
  }, [])

  return (
    <div css={mainBannerStyle}>
      <div css={bgTextContainerStyle}>
        <div
          ref={(el) => {
            parentRefs.current[0] = el
          }}
          css={[
            animateTextStyle,
            css`
              animation-direction: normal;
            `,
          ]}
        >
          <span>ON-WEAR&nbsp;</span>
          <span>ON-WEAR&nbsp;</span>
        </div>
        <div
          ref={(el) => {
            parentRefs.current[1] = el
          }}
          css={[
            animateTextStyle,
            css`
              animation-direction: reverse;
            `,
          ]}
        >
          <span>ON-WEAR&nbsp;</span>
          <span>ON-WEAR&nbsp;</span>
        </div>
      </div>

      <div css={containerStyle}>
        <div css={colStyle}>
          <h1 css={titleStyle}>ON-WEAR</h1>
          <p css={descStyle}>AI 시착 서비스, 개인화 추천 알고리즘 사용</p>
        </div>
      </div>
    </div>
  )
}

const mainBannerStyle = css`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(90deg, #4dabf7, #072bed);
  overflow: hidden;
  position: relative;
`

const bgTextContainerStyle = css`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  z-index: 0;
  display: flex;
  flex-direction: column;
  gap: 100px;
  opacity: 0.6;
`

const animateTextStyle = css`
  animation: textScrolling 20s linear infinite;
  will-change: transform;
  display: block;
  position: relative;
  white-space: nowrap;

  span {
    font-size: 280px;
    color: transparent;
    -webkit-text-stroke: 2px #a8e840;
    text-transform: uppercase;
    display: inline-block;
    line-height: 1;
    min-width: auto;
    font-weight: 800;
    font-family: 'Montserrat', sans-serif;
  }

  @keyframes textScrolling {
    0% {
      transform: translate3d(-100%, 0, 0);
    }
    100% {
      transform: translate3d(0%, 0, 0);
    }
  }
`

const containerStyle = css`
  padding: 30px;
  max-width: 1000px;
  width: 100%;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  text-align: center;
`

const colStyle = css`
  max-width: 800px;
  margin: 0 auto;
`

const titleStyle = css`
  font-size: 120px;
  margin: 0 0 20px;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  letter-spacing: -2px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`

const descStyle = css`
  font-size: 24px;
  font-weight: 300;
  margin: 0;
  color: #fff;
  opacity: 0.9;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`
