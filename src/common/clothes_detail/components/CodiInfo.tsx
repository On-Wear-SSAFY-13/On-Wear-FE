/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

type CodiDetailProps = {
  brand?: string
  name?: string
  price?: number
  productUrl?: string
  tags?: string[]
  viewMode: 'upper' | 'lower'
  onChangeViewMode: (mode: 'upper' | 'lower') => void
}

function formatPrice(num: number) {
  return num.toLocaleString('ko-KR')
}

export default function CodiDetail({
  brand = '브랜드명',
  name = '코디 아이템',
  price = 0,
  productUrl = '#',
  tags = [],
  viewMode,
  onChangeViewMode,
}: CodiDetailProps) {
  const displayName = name.replace(/([A-Za-z0-9])-([A-Za-z0-9])/g, '$1\u2011$2')
  return (
    <div css={codiInfoStyle}>
      <hr css={firstDividerStyle} />
      <div css={sliderContainerStyle}>
        <div css={sliderTrackStyle}>
          <div
            css={[
              sliderThumbStyle,
              viewMode === 'lower' && sliderThumbActiveStyle,
            ]}
          />
        </div>
        <button
          css={[
            sliderButtonStyle,
            viewMode === 'upper' && sliderButtonActiveStyle,
          ]}
          onClick={() => onChangeViewMode('upper')}
        >
          {viewMode === 'upper' ? <span>UPPER</span> : <span>U</span>}
        </button>
        <button
          css={[
            sliderButtonStyle,
            viewMode === 'lower' && sliderButtonActiveStyle,
          ]}
          onClick={() => onChangeViewMode('lower')}
        >
          {viewMode === 'lower' ? <span>LOWER</span> : <span>L</span>}
        </button>
      </div>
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
        <div css={rowStyle}>
          <span css={labelStyle}>URL</span>
          <a css={linkStyle} href={productUrl} target="_blank" rel="noreferrer">
            {productUrl}
          </a>
        </div>
      </div>

      {/* 하단 영역 - 태그 */}
      <div css={bottomSectionStyle}>
        {/* 태그 섹션 */}
        {tags && tags.length > 0 && (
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
      </div>
    </div>
  )
}

const codiInfoStyle = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  justify-content: space-between;
`

const sliderContainerStyle = css`
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 18px;
  padding: 3px;
  position: relative;
  justify-content: flex-start;
  width: fit-content;
`

const sliderTrackStyle = css`
  position: absolute;
  top: 3px;
  left: 3px;
  right: 3px;
  bottom: 3px;
  background: transparent;
  border-radius: 15px;
  pointer-events: none;
`

const sliderThumbStyle = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 60%;
  height: 100%;
  background: #fff;
  border-radius: 16px;
  transition: transform 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`

const sliderThumbActiveStyle = css`
  transform: translateX(66.67%);
`

const sliderButtonStyle = css`
  padding: 6px 12px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
  color: #666;
  transition: color 0.3s ease;
  position: relative;
  z-index: 1;
  border-radius: 14px;
  min-width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const sliderButtonActiveStyle = css`
  color: #333;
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
  white-space: normal;
  word-break: break-all; /* URL은 중간 분할 허용 */
  overflow-wrap: anywhere;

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

const bottomSectionStyle = css`
  margin-top: auto;
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`
