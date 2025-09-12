import React, { useRef, useEffect, useState, useMemo } from 'react'
import styled from '@emotion/styled'
import { gsap } from 'gsap'
import { Observer } from 'gsap/Observer'

gsap.registerPlugin(Observer)

interface ClothingItem {
  id: number
  image: string
  type: string
}

interface HybridScrollGridProps {
  items: ClothingItem[]
  activeTab: 'wishlist' | 'mycodi'
  activeCategory: '전체' | '상의' | '하의'
  className?: string
}

const HybridScrollGrid: React.FC<HybridScrollGridProps> = ({
  items,
  activeTab,
  activeCategory,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  const itemsPerPage = 12

  // 카테고리별 필터링
  const filteredItems = useMemo(() => {
    if (activeCategory === '전체') {
      return items
    }
    return items.filter((item) => {
      if (activeCategory === '상의') return item.type === 'top'
      if (activeCategory === '하의') return item.type === 'bottom'
      return true
    })
  }, [items, activeCategory])

  // 페이지별로 그룹화 (최대 10페이지)
  const pages = useMemo(() => {
    const pageGroups = []
    const maxPages = 10

    for (let i = 0; i < maxPages; i++) {
      const startIndex = i * itemsPerPage
      const endIndex = startIndex + itemsPerPage
      const pageItems = filteredItems.slice(startIndex, endIndex)

      if (pageItems.length > 0) {
        pageGroups.push(pageItems)
      } else if (i === 0 && filteredItems.length === 0) {
        // 빈 페이지라도 첫 번째는 추가
        pageGroups.push([])
      }
    }

    return pageGroups
  }, [filteredItems, itemsPerPage])

  const totalPages = pages.length || 1

  // 페이지 이동 함수
  const goToPage = (pageNumber: number) => {
    if (isAnimating || pageNumber === currentPage) return

    setIsAnimating(true)

    const container = containerRef.current
    if (!container) return

    // 모든 페이지 숨기기
    const allPages = container.querySelectorAll('.page-section')
    allPages.forEach((page, index) => {
      if (index === currentPage - 1) {
        gsap.to(page, {
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power2.inOut',
        })
      }
    })

    // 새 페이지 보이기
    const targetPage = container.querySelector(
      `.page-section:nth-child(${pageNumber})`,
    )
    if (targetPage) {
      gsap.fromTo(
        targetPage,
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          onComplete: () => {
            setCurrentPage(pageNumber)
            setIsAnimating(false)
          },
        },
      )
    }
  }

  // 다음/이전 페이지로 이동
  const nextPage = () => {
    const next = currentPage >= totalPages ? 1 : currentPage + 1
    goToPage(next)
  }

  const prevPage = () => {
    const prev = currentPage <= 1 ? totalPages : currentPage - 1
    goToPage(prev)
  }

  // GSAP Observer로 스크롤 감지
  useEffect(() => {
    if (totalPages <= 1) return

    const observer = Observer.create({
      target: window,
      type: 'wheel,touch,pointer',
      wheelSpeed: -1,
      onDown: () => !isAnimating && prevPage(),
      onUp: () => !isAnimating && nextPage(),
      tolerance: 10,
      preventDefault: true,
    })

    return () => observer.kill()
  }, [currentPage, totalPages, isAnimating])

  // 초기 설정
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 모든 페이지 숨기고 첫 번째 페이지만 보이기
    const allPages = container.querySelectorAll('.page-section')
    allPages.forEach((page, index) => {
      gsap.set(page, {
        autoAlpha: index === 0 ? 1 : 0,
        y: 0,
      })
    })

    setCurrentPage(1)
  }, [pages])

  // 탭/카테고리 변경 시 첫 페이지로 이동
  useEffect(() => {
    if (totalPages > 0) {
      setCurrentPage(1)
      const container = containerRef.current
      if (container) {
        const allPages = container.querySelectorAll('.page-section')
        allPages.forEach((page, index) => {
          gsap.set(page, {
            autoAlpha: index === 0 ? 1 : 0,
            y: 0,
          })
        })
      }
    }
  }, [activeTab, activeCategory])

  if (filteredItems.length === 0) {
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
    <HybridContainer className={className} ref={containerRef}>
      {pages.map((pageItems, pageIndex) => (
        <PageSection
          key={`page-${pageIndex}-${activeTab}-${activeCategory}`}
          className="page-section"
        >
          <ProductGrid>
            {pageItems.map((item, itemIndex) => (
              <ClothingItemCard key={`${item.id}-${pageIndex}-${itemIndex}`}>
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
          </ProductGrid>
        </PageSection>
      ))}

      {/* 우측 페이지 네비게이션 */}
      {totalPages > 1 && (
        <PageSidebar>
          <SidebarTitle>페이지</SidebarTitle>
          {Array.from({ length: totalPages }, (_, i) => (
            <PageButton
              key={i + 1}
              $isActive={currentPage === i + 1}
              onClick={() => goToPage(i + 1)}
              disabled={isAnimating}
            >
              {i + 1}
            </PageButton>
          ))}
        </PageSidebar>
      )}

      {/* 하단 페이지 정보 */}
      <PageInfo>
        <PageText>
          {currentPage} / {totalPages} 페이지
        </PageText>
        <ItemsText>총 {filteredItems.length}개 상품</ItemsText>
      </PageInfo>
    </HybridContainer>
  )
}

// Styled Components
const HybridContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #ffffff;
`

const PageSection = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 40px;
  max-width: 600px;
  width: 100%;

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    padding: 30px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    padding: 20px;
  }
`

const ClothingItemCard = styled.div`
  width: 100%;
  aspect-ratio: 82/120;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  background: #f5f5f5;

  &:hover {
    transform: scale(1.05) translateY(-4px);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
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

const PageSidebar = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 8px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  z-index: 10;

  @media (max-width: 768px) {
    right: 8px;
    padding: 12px 6px;
    gap: 6px;
  }
`

const SidebarTitle = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #666;
  text-align: center;
  margin-bottom: 4px;

  @media (max-width: 768px) {
    font-size: 10px;
  }
`

const PageButton = styled.button<{ $isActive: boolean }>`
  width: 32px;
  height: 32px;
  border: 1px solid ${(props) => (props.$isActive ? '#007bff' : '#ddd')};
  border-radius: 8px;
  background: ${(props) => (props.$isActive ? '#007bff' : 'white')};
  color: ${(props) => (props.$isActive ? 'white' : '#333')};
  font-size: 12px;
  font-weight: ${(props) => (props.$isActive ? '600' : '400')};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(:disabled) {
    background: ${(props) => (props.$isActive ? '#0056b3' : '#f8f9fa')};
    border-color: ${(props) => (props.$isActive ? '#0056b3' : '#007bff')};
    transform: ${(props) => (props.$isActive ? 'none' : 'scale(1.05)')};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    width: 28px;
    height: 28px;
    font-size: 11px;
  }
`

const PageInfo = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  z-index: 10;

  @media (max-width: 768px) {
    bottom: 16px;
    padding: 10px 16px;
  }
`

const PageText = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #333;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`

const ItemsText = styled.div`
  font-size: 11px;
  color: #666;

  @media (max-width: 768px) {
    font-size: 10px;
  }
`

export default HybridScrollGrid
