/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState } from 'react'
import { Info } from 'lucide-react'

export type RecommendHeadProps = {
  nickname?: string
}

export default function RecommendHead({
  nickname = '홍길동',
}: RecommendHeadProps) {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false)

  return (
    <div css={containerStyle}>
      <div css={titleRowStyle}>
        <p css={titleStyle}>{nickname} 님을 위한 특별한 추천</p>
        <div css={tooltipContainerStyle}>
          <Info
            css={infoIconStyle}
            onMouseEnter={() => setIsTooltipOpen(true)}
            onMouseLeave={() => setIsTooltipOpen(false)}
          />
          {isTooltipOpen && (
            <div css={tooltipStyle}>
              취향과 찜한 상품을 분석해 맞춤 상품을 추천해드려요.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const containerStyle = css`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`

const titleRowStyle = css`
  display: flex;
  align-items: center;
  gap: 10px;
`

const titleStyle = css`
  margin: 0;
  font-size: 30px;
  font-weight: 700;
`
const tooltipContainerStyle = css`
  position: relative;
  display: inline-flex;
  align-items: center;
`

const tooltipStyle = css`
  position: absolute;
  top: 50%;
  left: 100%;
  margin-left: 5px;
  transform: translateY(-50%);
  background: #e9ecef;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 13px;
  white-space: nowrap;
`

const infoIconStyle = css`
  width: 25px;
  height: 25px;
  margin-top: 5px;
`
