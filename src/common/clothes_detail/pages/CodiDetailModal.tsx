/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { createPortal } from 'react-dom'
import { useState, useEffect } from 'react'
import CodiImages from '@/common/clothes_detail/components/CodiImages'
import CodiDetail from '@/common/clothes_detail/components/CodiInfo'
import { useAuthStore } from '@/common/auth'
import NeedLoginToast from '@/common/components/NeedLoginToast'
import { sendUserMetrics } from '@/common/clothes_detail/apis/clothesDetailApi'

type LikeActionLog = {
  userId: number
  timestamp: string
  actionType: 'like' | 'unlike'
  productId: string | null
  searchTerm: string | null
}

type ClothesItem = {
  id: string
  brand: string
  name: string
  price: number
  productUrl: string
  tags?: string[]
  imageUrl: string
}

type CodiDetailData = {
  id: string
  upper?: ClothesItem
  lower?: ClothesItem
}

type CodiDetailModalProps = {
  open: boolean
  onClose: () => void
  data: CodiDetailData
  upperLiked: boolean
  lowerLiked: boolean
  onToggleUpperLike: () => void
  onToggleLowerLike: () => void
}

export default function CodiDetailModal({
  open,
  onClose,
  data,
  upperLiked,
  lowerLiked,
  onToggleUpperLike,
  onToggleLowerLike,
}: CodiDetailModalProps) {
  const { isLoggedIn, member } = useAuthStore()
  const [viewMode, setViewMode] = useState<'upper' | 'lower'>('upper')
  const [showLoginToast, setShowLoginToast] = useState(false)

  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        onClose()
      }
    }

    if (open) {
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  // 로그인 체크 공통 함수
  const checkLoginAndExecute = (callback: () => void) => {
    if (!isLoggedIn) {
      setShowLoginToast(true)
      return
    }
    callback()
  }

  // 세션스토리지 로그 저장 공통 함수
  const saveLikeActionToSession = async (
    productId: string,
    isLiked: boolean,
  ) => {
    const existingLogs: LikeActionLog[] = JSON.parse(
      sessionStorage.getItem('liked_products') || '[]',
    )

    const newLog: LikeActionLog = {
      userId: member?.memberId || 0,
      timestamp: new Date().toISOString(),
      actionType: isLiked ? 'like' : 'unlike',
      productId: productId,
      searchTerm: null, // 코디 모달에서는 검색어 정보 없음
    }

    let updatedLogs: LikeActionLog[]

    if (isLiked) {
      // 찜하기: 로그 추가
      updatedLogs = [...existingLogs, newLog]
    } else {
      // 찜 취소: 해당 상품 로그 제거
      updatedLogs = existingLogs.filter((log) => log.productId !== productId)
    }

    // 로그를 세션 스토리지에 저장
    sessionStorage.setItem('liked_products', JSON.stringify(updatedLogs))

    // 찜한 상품이 5개 이상이면 서버에 저장
    if (updatedLogs.length >= 5) {
      try {
        await sendUserMetrics(updatedLogs)
        // 저장 후 세션 스토리지 비우기
        sessionStorage.removeItem('liked_products')
      } catch (error) {
        console.error('서버 저장 중 오류 발생:', error)
      }
    }
  }

  // 찜하기 핸들러 (로그인 체크 + 세션스토리지 저장 포함)
  const handleToggleUpperLike = () => {
    checkLoginAndExecute(async () => {
      await onToggleUpperLike()
      if (data.upper?.id) {
        await saveLikeActionToSession(data.upper.id, !upperLiked)
      }
    })
  }

  const handleToggleLowerLike = () => {
    checkLoginAndExecute(async () => {
      await onToggleLowerLike()
      if (data.lower?.id) {
        await saveLikeActionToSession(data.lower.id, !lowerLiked)
      }
    })
  }

  // TRY ON 제거

  if (!open) return null

  const currentItem = viewMode === 'upper' ? data.upper : data.lower

  if (!currentItem) {
    return (
      <div css={backdropStyle} onClick={onClose}>
        <div css={containerStyle} onClick={(e) => e.stopPropagation()}>
          <button css={closeButtonStyle} onClick={onClose}>
            ✕
          </button>
          <p>
            선택한 {viewMode === 'upper' ? '상의' : '하의'} 정보가 없습니다.
          </p>
        </div>
      </div>
    )
  }

  return createPortal(
    <div css={backdropStyle} onClick={onClose}>
      <div css={containerStyle} onClick={(e) => e.stopPropagation()}>
        <button css={closeButtonStyle} onClick={onClose}>
          ✕
        </button>

        <section css={leftSectionStyle}>
          <div css={imageFillStyle}>
            <CodiImages src={currentItem.imageUrl} alt={currentItem.name} />
            <button
              css={likeBtnStyle}
              onClick={(e) => {
                e.stopPropagation()
                if (viewMode === 'upper') {
                  handleToggleUpperLike()
                } else {
                  handleToggleLowerLike()
                }
              }}
              aria-label="like"
            >
              <span
                css={likeIconStyle(
                  viewMode === 'upper' ? upperLiked : lowerLiked,
                )}
              >
                {(viewMode === 'upper' ? upperLiked : lowerLiked) ? '❤️' : '♡'}
              </span>
            </button>
          </div>
          {/* Upper/Lower 토글은 2열(CodiInfo) 탭으로 이동 */}
        </section>

        <section css={rightSectionStyle}>
          <CodiDetail
            brand={currentItem.brand}
            name={currentItem.name}
            price={currentItem.price}
            productUrl={currentItem.productUrl}
            tags={currentItem.tags}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
          />
        </section>
      </div>

      {/* 로그인 필요 토스트 */}
      <NeedLoginToast
        show={showLoginToast}
        onClose={() => setShowLoginToast(false)}
        message="로그인이 필요합니다."
      />
    </div>,
    document.body,
  )
}

const backdropStyle = css`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`

const containerStyle = css`
  background: #fff;
  width: 850px;
  height: 550px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding: 24px;
  position: relative;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const closeButtonStyle = css`
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
`

const leftSectionStyle = css`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 0;
`

const imageFillStyle = css`
  position: relative;
  width: 100%;
  height: 100%;
`

/* 좌측 슬라이더 토글 제거됨 (2열 탭으로 이동) */
const rightSectionStyle = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
`

const likeBtnStyle = css`
  position: absolute;
  top: 8px;
  right: 8px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease-in-out;
  overflow: hidden;

  &:before,
  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, #ff4444, #ff4444);
    border-radius: 50%;
    transition: transform 0.3s ease-in-out;
  }

  &:before {
    transform: translateX(-100%);
  }
  &:after {
    transform: translateX(100%);
  }

  &:hover {
    transform: scale(1.3);
    box-shadow: 0 4px 16px rgba(255, 68, 68, 0.5);
    border: 2px solid #ff4444;
    &:before {
      transform: translateX(0%);
    }
    &:after {
      transform: translateX(0%);
    }
  }
`

const likeIconStyle = (liked: boolean) => css`
  font-size: 14px;
  color: ${liked ? '#fa5252' : '#adb5bd'};
  transition: all 0.3s ease-in-out;
  position: relative;
  z-index: 1;
  button:hover & {
    color: white;
    transform: scale(1.2);
    filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.8));
  }
`
