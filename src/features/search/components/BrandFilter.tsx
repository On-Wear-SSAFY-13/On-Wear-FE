import { useState, useEffect } from 'react'
import styled from '@emotion/styled'

interface BrandFilterProps {
  onBrandsChange: (brands: string[]) => void
  availableBrands: string[]
  selectedBrands?: string[] // 현재 선택된 브랜드들
}

export default function BrandFilter({
  onBrandsChange,
  availableBrands,
  selectedBrands = [],
}: BrandFilterProps) {
  const [internalSelectedBrands, setInternalSelectedBrands] = useState<
    Set<string>
  >(new Set())

  // prop으로 받은 selectedBrands와 내부 상태 동기화
  const currentSelectedBrands =
    selectedBrands.length > 0 ? new Set(selectedBrands) : internalSelectedBrands

  // prop이 변경될 때 내부 상태 동기화
  useEffect(() => {
    if (selectedBrands.length > 0) {
      setInternalSelectedBrands(new Set(selectedBrands))
    } else {
      setInternalSelectedBrands(new Set())
    }
  }, [selectedBrands])
  const [searchTerm, setSearchTerm] = useState('')

  // 검색어에 따라 브랜드 필터링
  const filteredBrands = availableBrands.filter((brand) =>
    brand.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleBrandToggle = (brand: string) => {
    const newSelectedBrands = new Set(currentSelectedBrands)

    if (newSelectedBrands.has(brand)) {
      newSelectedBrands.delete(brand)
    } else {
      newSelectedBrands.add(brand)
    }

    setInternalSelectedBrands(newSelectedBrands)
    onBrandsChange(Array.from(newSelectedBrands))
  }

  const handleSelectAll = () => {
    if (currentSelectedBrands.size === filteredBrands.length) {
      // 모두 선택된 상태면 모두 해제
      setInternalSelectedBrands(new Set())
      onBrandsChange([])
    } else {
      // 모두 선택
      const allBrands = new Set(filteredBrands)
      setInternalSelectedBrands(allBrands)
      onBrandsChange(filteredBrands)
    }
  }

  return (
    <BrandFilterContainer>
      <FilterHeader>
        <FilterTitle>브랜드</FilterTitle>
        <FilterActions>
          <ActionButton onClick={handleSelectAll}>
            {selectedBrands.length === filteredBrands.length
              ? '전체 해제'
              : '전체 선택'}
          </ActionButton>
        </FilterActions>
      </FilterHeader>

      <SearchInput
        type="text"
        placeholder="브랜드 검색..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ListBox>
        {filteredBrands.map((brand) => (
          <ListButton
            key={brand}
            type="button"
            isActive={currentSelectedBrands.has(brand)}
            onClick={() => handleBrandToggle(brand)}
          >
            {brand}
          </ListButton>
        ))}
      </ListBox>

      {filteredBrands.length === 0 && searchTerm && (
        <NoResults>검색 결과가 없습니다.</NoResults>
      )}
    </BrandFilterContainer>
  )
}

const BrandFilterContainer = styled.div`
  padding: 0;
  background: transparent;
`

const FilterHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`

const FilterTitle = styled.h3`
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
`

const FilterActions = styled.div`
  display: flex;
  gap: 8px;
`

const ActionButton = styled.button`
  padding: 6px 10px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 10px;
  background: transparent;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: #a8e840;
    color: #a8e840;
  }
`

const SearchInput = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  border-radius: 8px;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 12px;
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;

  &:focus {
    outline: none;
    border-color: #a8e840;
    box-shadow: 0 0 0 2px rgba(168, 232, 64, 0.15);
  }
`

const ListBox = styled.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid #374151;
  border-radius: 8px;
  padding: 4px;
  background: #0f1115;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 auto;
  padding: 4px 20px;
  width: 100%;
  max-width: 280px;
`

const ListButton = styled.button<{ isActive: boolean }>`
  padding: 8px 14px;
  border: 1px solid
    ${(props) => (props.isActive ? '#a8e840' : 'rgba(255, 255, 255, 0.3)')};
  border-radius: 12px;
  background: ${(props) =>
    props.isActive ? 'rgba(168, 232, 64, 0.15)' : 'transparent'};
  color: ${(props) =>
    props.isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.9)'};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
  width: 100%;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #a8e840;
    background: ${(props) =>
      props.isActive
        ? 'rgba(168, 232, 64, 0.22)'
        : 'rgba(255, 255, 255, 0.06)'};
  }
`

const NoResults = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  padding: 20px;
`
