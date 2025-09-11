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
  const containerRef = useRef<HTMLDivElement>(null)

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

  // 스크롤 기반 페이지네이션 처리
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (isScrolling) return

      e.preventDefault()
      e.stopPropagation()

      const delta = e.deltaY
      const scrollThreshold = 50

      if (Math.abs(delta) > scrollThreshold) {
        setIsScrolling(true)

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

        // 스크롤 쿨다운
        setTimeout(() => setIsScrolling(false), 800)
      }
    },
    [currentPage, totalPages, isScrolling, onPageChange],
  )

  return (
    <GridContainer>
      <ScrollContainer ref={containerRef} onWheel={handleWheel}>
        <ClothingGrid $isTransitioning={isScrolling}>
          {displayedItems.map((item) => (
            <ClothingItem key={`${item.id}-${currentPage}`}>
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
      <PageInfo>
        <span>
          페이지 {currentPage} / {totalPages}
        </span>
        <ScrollHint>스크롤로 페이지 이동</ScrollHint>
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

const ClothingGrid = styled.div<{ $isTransitioning?: boolean }>`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  justify-items: center;
  height: 100%;
  transition: ${(props) =>
    props.$isTransitioning
      ? 'all 0.5s cubic-bezier(0.4, 0.0, 0.2, 1)'
      : 'none'};
  transform: ${(props) =>
    props.$isTransitioning ? 'translateY(-10px)' : 'translateY(0)'};
  opacity: ${(props) => (props.$isTransitioning ? '0.7' : '1')};

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`

const ClothingItem = styled.div`
  width: 100%;
  max-width: 110px;
  aspect-ratio: 82/120;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
  position: relative;
  display: flex;
  flex-shrink: 0;
  box-sizing: border-box;

  &:hover {
    transform: scale(1.02);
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

const PageInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  gap: 4px;
  border-top: 1px solid #eee;
  margin-top: 8px;

  span {
    color: #666;
    font-size: 14px;
    font-weight: 600;
  }
`

const ScrollHint = styled.div`
  color: #999;
  font-size: 12px;
  font-weight: 400;
`

export default ScrollPaginationGrid
