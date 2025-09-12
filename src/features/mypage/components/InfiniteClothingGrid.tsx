import React, { useRef, useEffect } from 'react'
import styled from '@emotion/styled'
import { gsap } from 'gsap'
import { Observer } from 'gsap/Observer'

gsap.registerPlugin(Observer)

interface ClothingItem {
  id: number
  image: string
  type: string
}

interface InfiniteClothingGridProps {
  items: ClothingItem[]
  activeTab: 'wishlist' | 'mycodi'
  activeCategory: '전체' | '상의' | '하의'
  className?: string
}

const InfiniteClothingGrid: React.FC<InfiniteClothingGridProps> = ({
  items,
  activeTab,
  activeCategory,
  className,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // 카테고리별 필터링
  const getFilteredItems = () => {
    if (activeCategory === '전체') {
      return items
    }
    return items.filter((item) => {
      if (activeCategory === '상의') return item.type === 'top'
      if (activeCategory === '하의') return item.type === 'bottom'
      return true
    })
  }

  const filteredItems = getFilteredItems()

  useEffect(() => {
    const container = containerRef.current
    if (!container || filteredItems.length === 0) return

    const gridItems = gsap.utils.toArray<HTMLDivElement>(container.children)
    if (!gridItems.length) return

    // 각 행의 높이 계산 (4개씩 배치)
    const itemsPerRow = 4
    const rows = Math.ceil(filteredItems.length / itemsPerRow)
    const firstRow = gridItems.slice(0, itemsPerRow)

    if (firstRow.length === 0) return

    // 첫 번째 행의 높이를 기준으로 행 높이 계산
    const rowHeight = firstRow[0].offsetHeight + 16 // gap 포함
    const totalHeight = rowHeight * rows

    const wrapFn = gsap.utils.wrap(-totalHeight, totalHeight)

    // 초기 위치 설정 (행 단위로)
    gridItems.forEach((item, i) => {
      const rowIndex = Math.floor(i / itemsPerRow)
      const y = rowIndex * rowHeight
      gsap.set(item, { y })
    })

    const observer = Observer.create({
      target: container,
      type: 'wheel,touch,pointer',
      preventDefault: true,
      onPress: ({ target }) => {
        ;(target as HTMLElement).style.cursor = 'grabbing'
      },
      onRelease: ({ target }) => {
        ;(target as HTMLElement).style.cursor = 'grab'
      },
      onChange: ({ deltaY, isDragging, event }) => {
        const d = event.type === 'wheel' ? -deltaY : deltaY
        const distance = isDragging ? d * 3 : d * 8

        gridItems.forEach((child) => {
          gsap.to(child, {
            duration: 0.4,
            ease: 'power2.out',
            y: `+=${distance}`,
            modifiers: {
              y: gsap.utils.unitize(wrapFn),
            },
          })
        })
      },
    })

    return () => {
      observer.kill()
    }
  }, [filteredItems])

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
    <InfiniteWrapper className={className} ref={wrapperRef}>
      <InfiniteContainer ref={containerRef}>
        {filteredItems.map((item) => (
          <ClothingItemCard key={`${item.id}-${activeTab}-${activeCategory}`}>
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
      </InfiniteContainer>

      <ScrollIndicator>
        <span>스크롤하여 더 많은 아이템 보기</span>
      </ScrollIndicator>
    </InfiniteWrapper>
  )
}

const InfiniteWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  overscroll-behavior: none;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background: linear-gradient(
      var(--dir, to bottom),
      rgba(255, 255, 255, 0.9),
      transparent
    );
    height: 20%;
    width: 100%;
    z-index: 2;
    pointer-events: none;
  }

  &::before {
    top: 0;
  }

  &::after {
    --dir: to top;
    bottom: 0;
  }
`

const InfiniteContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  overscroll-behavior: contain;
  cursor: grab;
  transform-origin: center center;
  padding: 40px 16px;
  width: 100%;
  max-width: 500px;

  &:active {
    cursor: grabbing;
  }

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

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  font-size: 12px;
  color: #666;
  font-weight: 500;
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  @media (max-width: 480px) {
    bottom: 10px;
    font-size: 11px;
    padding: 6px 12px;
  }
`

export default InfiniteClothingGrid
