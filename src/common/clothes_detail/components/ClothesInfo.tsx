/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

type ClothesInfoProps = {
  brand: string
  name: string
  price: number
  productUrl?: string
  tags: string[]
  liked: boolean
  onToggleLike: () => void
  onTryOn: () => void
}

function formatPrice(num: number) {
  return num.toLocaleString('ko-KR')
}

export default function ClothesInfo({
  brand,
  name,
  price,
  productUrl,
  tags,
  liked,
  onToggleLike,
  onTryOn,
}: ClothesInfoProps) {
  // 하이픈으로 어색하게 줄바꿈되는 영문 조합(예: T-SHIRT)을 비분리 하이픈(U+2011)으로 치환
  const displayName = name.replace(/([A-Za-z0-9])-([A-Za-z0-9])/g, '$1\u2011$2')
  return (
    <div css={clothesInfoStyle}>
      <hr css={firstDividerStyle} />
      <div css={metaStyle}>
        <div css={rowStyle}>
          <span css={labelStyle}>BRAND</span>
          <span css={textStyle}>{brand}</span>
        </div>
        <div css={rowStyle}>
          <span css={labelStyle}>NAME</span>
          <span css={textStyle}>{displayName}</span>
        </div>
        <div css={rowStyle}>
          <span css={labelStyle}>PRICE</span>
          <span css={priceStyle}>₩ {formatPrice(price)}</span>
        </div>
        {productUrl && (
          <div css={rowStyle}>
            <span css={labelStyle}>URL</span>
            <a
              css={linkStyle}
              href={productUrl}
              target="_blank"
              rel="noreferrer"
            >
              {productUrl}
            </a>
          </div>
        )}
      </div>

      {/* 태그 섹션 */}
      {tags.length > 0 && (
        <div css={tagsSectionStyle}>
          <span css={labelStyle}>TAGS</span>
          <div css={tagsContainerStyle}>
            {tags.map((tag, index) => (
              <span key={index} css={tagStyle}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <hr css={dividerStyle} />

      {/* 액션 버튼들 */}
      <div css={actionsStyle}>
        <button
          css={[actionButtonStyle, likeButtonStyle, liked && likedButtonStyle]}
          onClick={onToggleLike}
        >
          {liked ? '❤️' : '🩶'} {liked ? 'LIKED' : 'LIKE'}
        </button>
        <button css={[actionButtonStyle, tryOnButtonStyle]} onClick={onTryOn}>
          TRY ON
        </button>
      </div>
    </div>
  )
}

const clothesInfoStyle = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  justify-content: space-between;
`

const firstDividerStyle = css`
  border: none;
  height: 1px;
  background: #e9ecef;
  margin-right: 20px;
`

const dividerStyle = css`
  border: none;
  height: 1px;
  background: #e9ecef;
  margin: 0;
`

const metaStyle = css`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const rowStyle = css`
  display: flex;
  align-items: flex-start;
  padding: 8px 0;
  gap: 50px;
`

const labelStyle = css`
  font-weight: 600;
  color: #495057;
  min-width: 60px;
  border-bottom: 1px solid #666a6e;
  width: 10%;
`

const textStyle = css`
  color: #212529;
  text-align: right;
  font-weight: 700;
  flex: 1;
  white-space: normal; /* 여러 줄 허용 */
  word-break: keep-all; /* 한국어 단어 단위로 줄바꿈 */
  overflow-wrap: anywhere; /* 너무 긴 토큰은 적절히 분할 */
`

const priceStyle = css`
  color: #000000ff;
  font-weight: 700;
  font-size: 1.1em;
  text-align: right;
  flex: 1;
`

const linkStyle = css`
  color: #2f74beff;
  text-decoration: none;
  text-align: right;
  flex: 1;
  white-space: normal; /* 여러 줄 허용 */
  word-break: break-all; /* URL은 중간 분할 허용 */
  overflow-wrap: anywhere; /* 특수문자/긴 토큰 안전 분할 */

  &:hover {
    text-decoration: underline;
  }
`

const tagsSectionStyle = css`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const tagsContainerStyle = css`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
`

const tagStyle = css`
  background: #e3f2fd;
  color: #1976d2;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.85em;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  min-height: 28px;
  line-height: 1;
`

const actionsStyle = css`
  display: flex;
  gap: 12px;
`

const actionButtonStyle = css`
  flex: 1;
  padding: 12px 16px;
  border: none;
  border-radius: 3px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.95em;
`

const likeButtonStyle = css`
  background: #f8f9fa;
  color: #6c757d;
  border: 2px solid #e9ecef;

  &:hover {
    background: #e9ecef;
  }
`

const likedButtonStyle = css`
  background: #ffe6e6;
  color: #dc3545;
  border-color: #ffb3b3;
`

const tryOnButtonStyle = css`
  background: #1b7de7d0;
  color: white;

  &:hover {
    background: #0052aaff;
  }
`
