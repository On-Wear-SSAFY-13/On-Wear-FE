/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

type ClothesInfoProps = {
  brand: string
  name: string
  price: number
  productUrl?: string
  tags: string[]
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
}: ClothesInfoProps) {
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
          <span css={textStyle}>{name}</span>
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

      {/* 액션 버튼 제거: 찜하기는 이미지 우측 상단 하트로 이동 */}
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
  word-break: break-word;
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
  word-break: break-all;
  text-align: right;
  flex: 1;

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

/* 액션 버튼 관련 스타일 제거 */
