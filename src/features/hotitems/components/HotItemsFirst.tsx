/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { Flame } from 'lucide-react'

type CategoryType = 'upper' | 'lower'

interface HotItemsFirstProps {
  onCategoryClick: (category: CategoryType) => void
  isExiting?: boolean
}

export default function HotItemsFirst({
  onCategoryClick,
  isExiting = false,
}: HotItemsFirstProps) {
  return (
    <div css={[containerStyle, isExiting && exitingStyle]}>
      <div css={titleContainerStyle}>
        <Flame size={40} color="#ff6b35" />
        <h1 css={titleStyle}>Hot</h1>
      </div>

      {/* 카테고리 선택 이미지 */}
      <div css={categoryImageSectionStyle}>
        <div css={categoryImageContainerStyle}>
          <div
            css={categoryImageWrapperStyle}
            onClick={() => onCategoryClick('upper')}
            role="button"
            tabIndex={0}
          >
            <img
              css={categoryImageStyle}
              src="/src/common/assets/coditop.webp"
              alt="Upper Category"
            />
            <div css={categoryImageOverlayStyle}>
              <span css={categoryImageTextStyle}>Upper</span>
            </div>
          </div>
          <div
            css={categoryImageWrapperStyle}
            onClick={() => onCategoryClick('lower')}
            role="button"
            tabIndex={0}
          >
            <img
              css={categoryImageStyle}
              src="/src/common/assets/codibottom.webp"
              alt="Lower Category"
            />
            <div css={categoryImageOverlayStyle}>
              <span css={categoryImageTextStyle}>Lower</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 56px 20px 40px;
  transition:
    transform 0.45s ease,
    opacity 0.45s ease;
`

const exitingStyle = css`
  transform: translateY(-40px);
  opacity: 0;
`

const titleContainerStyle = css`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
`

const titleStyle = css`
  font-size: 48px;
  font-weight: bold;
  color: #ff6b35;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
`

const categoryImageSectionStyle = css`
  display: flex;
  justify-content: center;
  width: 100%;
`

const categoryImageContainerStyle = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  max-width: 1200px;
  width: 100%;
  padding: 0 12px;
`

const categoryImageWrapperStyle = css`
  position: relative;
  cursor: pointer;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }
`

const categoryImageStyle = css`
  width: 100%;
  height: 45vh;
  min-height: 340px;
  max-height: 560px;
  object-fit: cover;
  transition: all 0.3s ease;
`

const categoryImageOverlayStyle = css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  pointer-events: none; /* make entire card clickable */
`

const categoryImageTextStyle = css`
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  text-transform: uppercase;
  letter-spacing: 2px;
`
