import { useState } from 'react'
import styled from '@emotion/styled'
import PriceFilter from '@/features/search/components/PriceFilter'
import SortFilter, {
  type SortOption,
} from '@/features/search/components/SortFilter'
import BrandFilter from '@/features/search/components/BrandFilter'
import StyleFilter from '@/features/search/components/StyleFilter'

interface FilterSectionProps {
  priceRanges: { min: number; max: number }[]
  onPriceRangesChange: (ranges: { min: number; max: number }[]) => void
  selectedBrands: string[]
  onBrandsChange: (brands: string[]) => void
  selectedStyles: string[]
  onStylesChange: (styles: string[]) => void
  wishlistOnly: boolean
  onWishlistChange: (wishlistOnly: boolean) => void
  sortOption: SortOption | null
  onSortChange: (sortOption: SortOption | null) => void
  availableBrands: string[]
  availableStyles: string[]
}

export default function FilterSection({
  priceRanges,
  onPriceRangesChange,
  selectedBrands,
  onBrandsChange,
  selectedStyles,
  onStylesChange,
  wishlistOnly,
  onWishlistChange,
  sortOption,
  onSortChange,
  availableBrands,
  availableStyles,
}: FilterSectionProps) {
  const [activeFilter, setActiveFilter] = useState<
    'price' | 'brand' | 'style' | 'wishlist' | 'sort' | null
  >(null)

  return (
    <FilterSectionContainer>
      {/* 필터 탭 */}
      <FilterTabs>
        <FilterTab
          isActive={activeFilter === 'price'}
          onClick={() => {
            setActiveFilter(activeFilter === 'price' ? null : 'price')
            if (activeFilter !== 'price') {
              onWishlistChange(false) // 다른 탭 클릭 시 찜한 상품 필터 해제
            }
          }}
        >
          가격별 {priceRanges.length > 0 && `(${priceRanges.length})`}
        </FilterTab>
        <FilterTab
          isActive={activeFilter === 'brand'}
          onClick={() => {
            setActiveFilter(activeFilter === 'brand' ? null : 'brand')
            if (activeFilter !== 'brand') {
              onWishlistChange(false) // 다른 탭 클릭 시 찜한 상품 필터 해제
            }
          }}
        >
          브랜드별 {selectedBrands.length > 0 && `(${selectedBrands.length})`}
        </FilterTab>
        <FilterTab
          isActive={activeFilter === 'style'}
          onClick={() => {
            setActiveFilter(activeFilter === 'style' ? null : 'style')
            if (activeFilter !== 'style') {
              onWishlistChange(false) // 다른 탭 클릭 시 찜한 상품 필터 해제
            }
          }}
        >
          스타일별 {selectedStyles.length > 0 && `(${selectedStyles.length})`}
        </FilterTab>
        <FilterTab
          isActive={activeFilter === 'wishlist'}
          onClick={() => {
            if (activeFilter === 'wishlist') {
              // 이미 활성화된 경우: 필터 닫기
              setActiveFilter(null)
              onWishlistChange(false) // 찜한 상품 필터 해제
            } else {
              // 활성화되지 않은 경우: 필터 열고 찜한 상품만 보기 활성화
              setActiveFilter('wishlist')
              onWishlistChange(true)
            }
          }}
        >
          찜한 상품 {wishlistOnly && '(선택됨)'}
        </FilterTab>
        <FilterTab
          isActive={activeFilter === 'sort'}
          onClick={() => {
            setActiveFilter(activeFilter === 'sort' ? null : 'sort')
            if (activeFilter !== 'sort') {
              onWishlistChange(false) // 다른 탭 클릭 시 찜한 상품 필터 해제
            }
          }}
        >
          정렬 {sortOption && '(선택됨)'}
        </FilterTab>
      </FilterTabs>

      {/* 필터 컴포넌트들 */}
      {activeFilter === 'price' && (
        <Panel>
          <PanelScroll>
            <PriceFilter
              onPriceRangesChange={onPriceRangesChange}
              priceRanges={priceRanges}
            />
          </PanelScroll>
        </Panel>
      )}

      {activeFilter === 'brand' && (
        <Panel>
          <PanelScroll>
            <BrandFilter
              onBrandsChange={onBrandsChange}
              availableBrands={availableBrands}
              selectedBrands={selectedBrands}
            />
          </PanelScroll>
        </Panel>
      )}

      {activeFilter === 'style' && (
        <Panel>
          <PanelScroll>
            <StyleFilter
              onStylesChange={onStylesChange}
              availableStyles={availableStyles}
              selectedStyles={selectedStyles}
            />
          </PanelScroll>
        </Panel>
      )}

      {activeFilter === 'sort' && (
        <Panel>
          <PanelScroll>
            <SortFilter onSortChange={onSortChange} sortOption={sortOption} />
          </PanelScroll>
        </Panel>
      )}
    </FilterSectionContainer>
  )
}

const FilterSectionContainer = styled.div`
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  color: #ffffff;
  background: transparent;
`

const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  justify-content: flex-start;
`

const FilterTab = styled.button<{ isActive: boolean }>`
  padding: 8px 14px;
  border: 1px solid
    ${(props) => (props.isActive ? '#a8e840' : 'rgba(255, 255, 255, 0.3)')};
  border-radius: 20px;
  background: ${(props) =>
    props.isActive ? 'rgba(168, 232, 64, 0.15)' : 'transparent'};
  color: ${(props) =>
    props.isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.9)'};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #a8e840;
    background: ${(props) =>
      props.isActive
        ? 'rgba(168, 232, 64, 0.22)'
        : 'rgba(255, 255, 255, 0.06)'};
  }
`

const Panel = styled.div`
  padding: 12px;
  background: rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  backdrop-filter: blur(4px);
  max-height: 50vh;
  overflow-y: auto;
  overscroll-behavior: contain;
`

const PanelScroll = styled.div`
  max-height: 46vh;
  overflow-y: auto;
  overscroll-behavior: contain;
`
