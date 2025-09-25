import { useState, useEffect } from 'react'
import styled from '@emotion/styled'

export type SortOption = 'name-asc' | 'name-desc' | 'price-high' | 'price-low'

interface SortFilterProps {
  onSortChange: (sortOption: SortOption | null) => void
  sortOption?: SortOption | null // 현재 선택된 정렬 옵션
}

export default function SortFilter({
  onSortChange,
  sortOption: propSortOption,
}: SortFilterProps) {
  const [internalSelectedSort, setInternalSelectedSort] =
    useState<SortOption | null>(null)

  // prop으로 받은 sortOption과 내부 상태 동기화
  // propSortOption이 undefined가 아닌 경우 (null 포함) prop 값을 우선 사용
  const currentSelectedSort =
    propSortOption !== undefined ? propSortOption : internalSelectedSort

  // prop이 변경될 때 내부 상태 동기화
  useEffect(() => {
    if (propSortOption !== undefined) {
      setInternalSelectedSort(propSortOption)
    }
  }, [propSortOption])

  const handleSortSelect = (sortOption: SortOption) => {
    if (currentSelectedSort === sortOption) {
      // 이미 선택된 정렬이면 해제
      setInternalSelectedSort(null)
      onSortChange(null)
    } else {
      // 새로운 정렬 선택
      setInternalSelectedSort(sortOption)
      onSortChange(sortOption)
    }
  }

  const sortOptions = [
    { key: 'name-asc' as SortOption, label: '이름순 (가나다)' },
    { key: 'name-desc' as SortOption, label: '이름순 (하파타)' },
    { key: 'price-high' as SortOption, label: '고가순' },
    { key: 'price-low' as SortOption, label: '저가순' },
  ]

  return (
    <SortButtons>
      {sortOptions.map((option) => (
        <SortButton
          key={option.key}
          isActive={currentSelectedSort === option.key}
          onClick={() => handleSortSelect(option.key)}
        >
          {option.label}
        </SortButton>
      ))}
    </SortButtons>
  )
}

const SortButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
  max-width: 280px;
`

const SortButton = styled.button<{ isActive: boolean }>`
  padding: 8px 14px;
  border: 1px solid ${(props) => (props.isActive ? '#a8e840' : '#374151')};
  border-radius: 5px;
  background: ${(props) =>
    props.isActive ? 'rgba(168, 232, 64, 0.15)' : '#1a1a1a'};
  color: ${(props) => (props.isActive ? '#ffffff' : '#9ca3af')};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 36px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #a8e840;
    background: ${(props) =>
      props.isActive ? 'rgba(168, 232, 64, 0.3)' : '#0f1115'};
    color: #a8e840;
    transform: translateY(-1px);
    box-shadow: ${(props) =>
      props.isActive
        ? '0 4px 12px rgba(0, 0, 0, 0.3), 0 0 20px rgba(168, 232, 64, 0.3)'
        : '0 2px 8px rgba(0, 0, 0, 0.2)'};
  }
`
