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
  // 영문 하이픈 조합(T-SHIRT 등)이 줄바꿈 시 어색하게 끊기지 않도록 비분리 하이픈으로 치환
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
  word-break: break-all;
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

/* 액션 버튼 관련 스타일 제거 */
