/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useEffect } from 'react'
import { getPopularProducts } from '@/features/hotitems/apis/hotItemsApi'

type CategoryType = 'upper' | 'lower'

interface HotItemsFirstProps {
  onCategoryClick: (category: CategoryType) => void
  isExiting?: boolean
}

export default function HotItemsFirst({
  onCategoryClick,
  isExiting = false,
}: HotItemsFirstProps) {
  const [upperImage, setUpperImage] = useState<string>('')
  const [lowerImage, setLowerImage] = useState<string>('')

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        // 상의와 하의 각각 첫 번째 상품만 가져오기
        const [upperResponse, lowerResponse] = await Promise.all([
          getPopularProducts('upper', 0, 1),
          getPopularProducts('lower', 0, 1),
        ])

        // 상의 첫 번째 아이템 이미지 설정
        if (
          upperResponse.success &&
          upperResponse.data.popularClothes.content.length > 0
        ) {
          const firstUpper = upperResponse.data.popularClothes.content[0]
          setUpperImage(firstUpper.productImageUrl)
        }

        // 하의 첫 번째 아이템 이미지 설정
        if (
          lowerResponse.success &&
          lowerResponse.data.popularClothes.content.length > 0
        ) {
          const firstLower = lowerResponse.data.popularClothes.content[0]
          setLowerImage(firstLower.productImageUrl)
        }
      } catch (error) {
        console.error('Error fetching hero images:', error)
        // 에러 시 기본 이미지 유지
      }
    }

    fetchHeroImages()
  }, [])

  return (
    <div css={[containerStyle, isExiting && exitingStyle]}>
      <div css={titleContainerStyle}>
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
            {upperImage && (
              <img
                css={categoryImageStyle}
                src={upperImage}
                alt="Upper Category"
              />
            )}
            <div css={categoryImageOverlayStyle} className="overlay">
              <span css={categoryImageTextStyle}>Upper</span>
            </div>
          </div>
          <div
            css={categoryImageWrapperStyle}
            onClick={() => onCategoryClick('lower')}
            role="button"
            tabIndex={0}
          >
            {lowerImage && (
              <img
                css={categoryImageStyle}
                src={lowerImage}
                alt="Lower Category"
              />
            )}
            <div css={categoryImageOverlayStyle} className="overlay">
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
  color: rgb(0, 0, 0);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
  border-bottom: 3px solid #ff0000ff;
  padding-bottom: 10px;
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
  border-radius: 3px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }

  &:hover img {
    filter: grayscale(0%);
  }

  &:hover .overlay {
    opacity: 1;
  }
`

const categoryImageStyle = css`
  width: 100%;
  height: 90vh;
  min-height: 340px;
  max-height: 580px;
  object-fit: cover;
  transition: all 0.4s ease;
  filter: grayscale(100%) brightness(0.4);
`

const categoryImageOverlayStyle = css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
  pointer-events: none; /* make entire card clickable */
  opacity: 0;
`

const categoryImageTextStyle = css`
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  text-transform: uppercase;
  letter-spacing: 2px;
`
