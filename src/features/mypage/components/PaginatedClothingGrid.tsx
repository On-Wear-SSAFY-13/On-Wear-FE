import React, { useMemo } from 'react'
import styled from '@emotion/styled'

interface ClothingItem {
  id: number
  image: string
  type: string
}

interface PaginatedClothingGridProps {
  items: ClothingItem[]
  activeTab: 'wishlist' | 'mycodi'
  activeCategory: '전체' | '상의' | '하의'
  currentPage: number
  onPageChange: (page: number) => void
  className?: string
}

const PaginatedClothingGrid: React.FC<PaginatedClothingGridProps> = ({
  items,
  activeTab,
  activeCategory,
  currentPage,
  onPageChange,
  className,
}) => {
  const itemsPerPage = 12

  // 카테고리별 필터링
  const getFilteredItems = useMemo(() => {
    if (activeCategory === '전체') {
      return items
    }
    return items.filter((item) => {
      if (activeCategory === '상의') return item.type === 'top'
      if (activeCategory === '하의') return item.type === 'bottom'
      return true
    })
  }, [items, activeCategory])

  // 현재 페이지의 아이템들 계산
  const { displayedItems, totalPages } = useMemo(() => {
    const filtered = getFilteredItems
    const total = Math.ceil(filtered.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage

    return {
      displayedItems: filtered.slice(startIndex, endIndex),
      totalPages: total,
    }
  }, [getFilteredItems, currentPage, itemsPerPage])

  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  if (getFilteredItems.length === 0) {
    return (
      <EmptyState>
        <EmptyMessage>
          {activeTab === 'wishlist'
            ? '위시리스트가 비어있습니다'
            : '마이코디가 비어있습니다'}
        </EmptyMessage>
        <EmptySubMessage>아이템을 추가해보세요!</EmptySubMessage>
      </EmptyState>
    )
  }

  return (
    <GridContainer className={className}>
      <ClothingGrid>
        {displayedItems.map((item) => (
          <ClothingItemCard
            key={`${item.id}-${activeTab}-${activeCategory}-${currentPage}`}
          >
            <ClothingImage
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </ClothingItemCard>
        ))}
      </ClothingGrid>

      <PaginationContainer>
        <PaginationInfo>
          <PageText>
            페이지 {currentPage} / {totalPages}
          </PageText>
          <ItemsText>
            {getFilteredItems.length}개 중 {displayedItems.length}개 표시
          </ItemsText>
        </PaginationInfo>

        <NavigationButtons>
          <NavButton
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            $isDisabled={currentPage === 1}
          >
            <ButtonIcon>‹</ButtonIcon>
            이전
          </NavButton>

          <PageNumbers>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const startPage = Math.max(1, currentPage - 2)
              const pageNum = startPage + i

              if (pageNum > totalPages) return null

              return (
                <PageNumber
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  $isActive={pageNum === currentPage}
                >
                  {pageNum}
                </PageNumber>
              )
            }).filter(Boolean)}
          </PageNumbers>

          <NavButton
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            $isDisabled={currentPage === totalPages}
          >
            다음
            <ButtonIcon>›</ButtonIcon>
          </NavButton>
        </NavigationButtons>
      </PaginationContainer>
    </GridContainer>
  )
}

const GridContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const ClothingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  justify-items: center;
  padding: 16px;
  flex: 1;
  overflow-y: auto;

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`

const ClothingItemCard = styled.div`
  width: 100%;
  max-width: 110px;
  aspect-ratio: 82/120;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  display: flex;
  flex-shrink: 0;
  box-sizing: border-box;
  background: #f5f5f5;

  &:hover {
    transform: scale(1.05) translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    z-index: 1;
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
`

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 40px 20px;
  text-align: center;
`

const EmptyMessage = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
`

const EmptySubMessage = styled.div`
  font-size: 14px;
  color: #999;
`

const PaginationContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-top: 1px solid #eee;
  gap: 12px;
  background: white;
`

const PaginationInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 4px;
  }
`

const PageText = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #333;
`

const ItemsText = styled.div`
  font-size: 12px;
  color: #666;
`

const NavigationButtons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 8px;
  }
`

const NavButton = styled.button<{ $isDisabled: boolean }>`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: ${(props) => (props.$isDisabled ? '#f5f5f5' : 'white')};
  color: ${(props) => (props.$isDisabled ? '#999' : '#333')};
  font-size: 14px;
  font-weight: 500;
  cursor: ${(props) => (props.$isDisabled ? 'not-allowed' : 'pointer')};
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => (props.$isDisabled ? '#f5f5f5' : '#f8f9fa')};
    border-color: ${(props) => (props.$isDisabled ? '#ddd' : '#ccc')};
  }
`

const ButtonIcon = styled.span`
  font-size: 16px;
  font-weight: bold;
`

const PageNumbers = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`

const PageNumber = styled.button<{ $isActive: boolean }>`
  width: 32px;
  height: 32px;
  border: 1px solid ${(props) => (props.$isActive ? '#007bff' : '#ddd')};
  border-radius: 6px;
  background: ${(props) => (props.$isActive ? '#007bff' : 'white')};
  color: ${(props) => (props.$isActive ? 'white' : '#333')};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${(props) => (props.$isActive ? '#0056b3' : '#f8f9fa')};
    border-color: ${(props) => (props.$isActive ? '#0056b3' : '#ccc')};
  }
`

export default PaginatedClothingGrid
