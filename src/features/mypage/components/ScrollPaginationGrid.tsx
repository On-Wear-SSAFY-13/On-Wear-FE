import React, { useState, useRef, useCallback } from 'react'
import styled from '@emotion/styled'

interface ClothingItem {
  id: number
  image: string
  type: string
}

interface ScrollPaginationGridProps {
  activeTab: 'wishlist' | 'mycodi'
  activeCategory: '전체' | '상의' | '하의'
  wishlistItems: ClothingItem[]
  myCodiItems: ClothingItem[]
  currentPage: number
  onPageChange: (page: number) => void
}

const ScrollPaginationGrid: React.FC<ScrollPaginationGridProps> = ({
  activeTab,
  activeCategory,
  wishlistItems,
  myCodiItems,
  currentPage,
  onPageChange,
}) => {
  const [isScrolling, setIsScrolling] = useState(false)
  const [transitionDirection, setTransitionDirection] = useState<
    'up' | 'down' | null
  >(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [touchStartY, setTouchStartY] = useState(0)
  const [touchStartTime, setTouchStartTime] = useState(0)

  const itemsPerPage = 12
  const currentItems = activeTab === 'wishlist' ? wishlistItems : myCodiItems

  // 필터링된 아이템 가져오기
  const getFilteredItems = useCallback(() => {
    if (activeCategory === '전체') {
      return currentItems
    }
    // 카테고리별 필터링 로직 (현재는 전체 아이템을 반환)
    return currentItems
  }, [currentItems, activeCategory])

  // 현재 페이지의 아이템들 가져오기
  const getCurrentPageItems = useCallback(() => {
    const filteredItems = getFilteredItems()
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage

    return {
      items: filteredItems.slice(startIndex, endIndex),
      totalPages,
    }
  }, [getFilteredItems, currentPage, itemsPerPage])

  const { items: displayedItems, totalPages } = getCurrentPageItems()

  // 스크롤 기반 페이지네이션 처리 (개선된 버전)
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (isScrolling) return

      e.preventDefault()
      e.stopPropagation()

      const delta = e.deltaY
      const scrollThreshold = 50 // 더 안정적인 반응을 위해 증가

      if (Math.abs(delta) > scrollThreshold) {
        const direction = delta > 0 ? 'down' : 'up'
        setTransitionDirection(direction)
        setIsScrolling(true)

        // 페이지 변경을 약간 지연시켜 애니메이션이 시작된 후 실행
        setTimeout(() => {
          if (delta > 0) {
            // 아래로 스크롤 - 다음 페이지
            if (currentPage < totalPages) {
              onPageChange(currentPage + 1)
            } else {
              // 마지막 페이지에서 첫 페이지로
              onPageChange(1)
            }
          } else {
            // 위로 스크롤 - 이전 페이지
            if (currentPage > 1) {
              onPageChange(currentPage - 1)
            } else {
              // 첫 페이지에서 마지막 페이지로
              onPageChange(totalPages)
            }
          }
        }, 50)

        // 애니메이션 완료 후 상태 리셋
        setTimeout(() => {
          setIsScrolling(false)
          setTransitionDirection(null)
        }, 500)
      }
    },
    [currentPage, totalPages, isScrolling, onPageChange],
  )

  // 터치 스크롤 핸들러 (모바일 지원)
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (isScrolling) return
      setTouchStartY(e.touches[0].clientY)
      setTouchStartTime(Date.now())
    },
    [isScrolling],
  )

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (isScrolling || !touchStartY) return

      const touchEndY = e.changedTouches[0].clientY
      const deltaY = touchStartY - touchEndY
      const deltaTime = Date.now() - touchStartTime

      // 최소 이동 거리와 시간 체크 (너무 빠르거나 짧은 터치는 무시)
      if (Math.abs(deltaY) > 50 && deltaTime > 100 && deltaTime < 1000) {
        const direction = deltaY > 0 ? 'down' : 'up'
        setTransitionDirection(direction)
        setIsScrolling(true)

        // 터치 기반 페이지 변경도 지연 실행
        setTimeout(() => {
          if (deltaY > 0) {
            // 위로 스와이프 - 다음 페이지
            if (currentPage < totalPages) {
              onPageChange(currentPage + 1)
            } else {
              onPageChange(1)
            }
          } else {
            // 아래로 스와이프 - 이전 페이지
            if (currentPage > 1) {
              onPageChange(currentPage - 1)
            } else {
              onPageChange(totalPages)
            }
          }
        }, 50)

        // 애니메이션 완료 후 상태 리셋
        setTimeout(() => {
          setIsScrolling(false)
          setTransitionDirection(null)
        }, 500)
      }

      setTouchStartY(0)
    },
    [
      isScrolling,
      touchStartY,
      touchStartTime,
      currentPage,
      totalPages,
      onPageChange,
    ],
  )

  return (
    <GridContainer>
      <ScrollContainer
        ref={containerRef}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <ClothingGrid
          $isTransitioning={isScrolling}
          $direction={transitionDirection}
        >
          {displayedItems.map((item, index) => (
            <ClothingItem
              key={`${item.id}-${currentPage}`}
              $index={index}
              $isTransitioning={isScrolling}
            >
              <ClothingImage
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              />
            </ClothingItem>
          ))}
        </ClothingGrid>
      </ScrollContainer>

      {/* 페이지 정보 표시 */}
      <PageInfo $isTransitioning={isScrolling}>
        <PageNumber $isTransitioning={isScrolling}>
          페이지 {currentPage} / {totalPages}
        </PageNumber>
        <ScrollHint $isTransitioning={isScrolling}>
          {isScrolling
            ? `${transitionDirection === 'down' ? '다음' : '이전'} 페이지로 이동 중...`
            : '스크롤 또는 스와이프로 페이지 이동'}
        </ScrollHint>
      </PageInfo>
    </GridContainer>
  )
}

const GridContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const ScrollContainer = styled.div`
  flex: 1;
  overflow: hidden;
  padding: 16px;
  padding-right: 20px;
  position: relative;
`

const ClothingGrid = styled.div<{
  $isTransitioning?: boolean
  $direction?: 'up' | 'down' | null
}>`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  justify-items: center;
  height: 100%;
  transition: ${(props) =>
    props.$isTransitioning
      ? 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' // nitex 스타일의 부드러운 곡선
      : 'none'};

  ${(props) => {
    if (!props.$isTransitioning)
      return `
      transform: translateY(0) scale(1);
      opacity: 1;
    `

    const translateY = props.$direction === 'down' ? '-20px' : '20px'
    return `
      transform: translateY(${translateY}) scale(0.96);
      opacity: 0.6;
    `
  }}

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`

const ClothingItem = styled.div<{
  $index?: number
  $isTransitioning?: boolean
}>`
  width: 100%;
  max-width: 110px;
  aspect-ratio: 82/120;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  display: flex;
  flex-shrink: 0;
  box-sizing: border-box;

  transition: ${(props) =>
    props.$isTransitioning
      ? `all 0.6s cubic-bezier(0.16, 1, 0.3, 1)`
      : 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'};

  // staggered 애니메이션 지연 (nitex 스타일)
  transition-delay: ${(props) =>
    props.$isTransitioning && props.$index !== undefined
      ? `${props.$index * 0.03}s`
      : '0s'};

  ${(props) => {
    if (props.$isTransitioning)
      return `
      transform: scale(0.95) translateY(5px);
      opacity: 0.7;
    `
    return `
      transform: scale(1) translateY(0);
      opacity: 1;
    `
  }}

  &:hover {
    transform: ${(props) =>
      props.$isTransitioning
        ? 'scale(0.95) translateY(5px)'
        : 'scale(1.05) translateY(-2px)'};
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    z-index: 10;
  }
`

const ClothingImage = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%);
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><rect width="40" height="40" fill="%23f0f0f0"/><path d="M20 15l5 5-5 5-5-5z" fill="%23ccc"/></svg>');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  border-radius: 13px;
  position: relative;
  display: block;
  box-sizing: border-box;
  z-index: 1;
`

const PageInfo = styled.div<{ $isTransitioning?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  gap: 4px;
  border-top: 1px solid #eee;
  margin-top: 8px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  ${(props) =>
    props.$isTransitioning &&
    `
    transform: translateY(2px);
    opacity: 0.8;
  `}
`

const PageNumber = styled.span<{ $isTransitioning?: boolean }>`
  color: #666;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  ${(props) =>
    props.$isTransitioning &&
    `
    transform: scale(1.05);
    color: #333;
    font-weight: 700;
  `}
`

const ScrollHint = styled.div<{ $isTransitioning?: boolean }>`
  color: #999;
  font-size: 12px;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  min-height: 16px;
  display: flex;
  align-items: center;

  ${(props) =>
    props.$isTransitioning &&
    `
    color: #666;
    font-weight: 500;
  `}
`

export default ScrollPaginationGrid
