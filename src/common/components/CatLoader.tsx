import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const CatLoader = () => {
  return (
    <LoaderContainer>
      <CatBox>
        <Cat>
          <CatBody />
          <CatBody />
          <CatTail />
          <CatHead />
        </Cat>
      </CatBox>
      <LoadingText>시착 중...</LoadingText>
    </LoaderContainer>
  )
}

// 정확한 keyframe 애니메이션 복제
const rotating = keyframes`
  from {
    transform: rotate(720deg);
  }
  to {
    transform: none;
  }
`

// Styled components - 원본 CSS 구조 완전 복제
const LoaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: 20px;
`

const CatBox = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #e6dcdc;
  width: 200px;
  height: 200px;
  border-radius: 8px;
`

const Cat = styled.div`
  position: relative;
  width: 100%;
  max-width: 10em;
  overflow: hidden;
  background-color: #e6dcdc;

  &::before {
    content: '';
    display: block;
    padding-bottom: 100%;
  }

  &:hover > * {
    animation-play-state: paused;
  }

  &:active > * {
    animation-play-state: running;
  }
`

const CatElement = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  animation: ${rotating} 2.79s cubic-bezier(0.65, 0.54, 0.12, 0.93) infinite;

  &::before {
    content: '';
    position: absolute;
    width: 50%;
    height: 50%;
    background-size: 200%;
    background-repeat: no-repeat;
    background-image: url('https://images.weserv.nl/?url=i.imgur.com/M1raXX3.png&il');
  }
`

const CatHead = styled(CatElement)`
  &::before {
    top: 0;
    right: 0;
    background-position: 100% 0%;
    transform-origin: 0% 100%;
    transform: rotate(90deg);
  }
`

const CatTail = styled(CatElement)`
  animation-delay: 0.2s;

  &::before {
    left: 0;
    bottom: 0;
    background-position: 0% 100%;
    transform-origin: 100% 0%;
    transform: rotate(-30deg);
  }
`

const CatBody = styled(CatElement)`
  animation-delay: 0.1s;

  &:nth-of-type(2) {
    animation-delay: 0.2s;
  }

  &::before {
    right: 0;
    bottom: 0;
    background-position: 100% 100%;
    transform-origin: 0% 0%;
  }
`

const LoadingText = styled.div`
  margin-top: 20px;
  font-family: 'NanumSquare', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #2c3e50;
  text-align: center;

  /* 반응형 폰트 크기 */
  @media (min-width: 1200px) {
    font-size: 18px;
  }

  @media (min-width: 1024px) and (max-width: 1199px) {
    font-size: 14px;
  }

  @media (max-width: 767px) {
    font-size: 14px;
  }

  @media (max-width: 479px) {
    font-size: 12px;
  }
`

export default CatLoader
