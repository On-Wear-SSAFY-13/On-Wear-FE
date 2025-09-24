import { useState, useEffect } from 'react'
import styled from '@emotion/styled'

interface StyleFilterProps {
  onStylesChange: (styles: string[]) => void
  availableStyles: string[]
  selectedStyles?: string[] // 현재 선택된 스타일들
}

export default function StyleFilter({
  onStylesChange,
  availableStyles,
  selectedStyles = [],
}: StyleFilterProps) {
  const [internalSelectedStyles, setInternalSelectedStyles] = useState<
    Set<string>
  >(new Set())

  // prop으로 받은 selectedStyles와 내부 상태 동기화
  const currentSelectedStyles =
    selectedStyles.length > 0 ? new Set(selectedStyles) : internalSelectedStyles

  // prop이 변경될 때 내부 상태 동기화
  useEffect(() => {
    if (selectedStyles.length > 0) {
      setInternalSelectedStyles(new Set(selectedStyles))
    } else {
      setInternalSelectedStyles(new Set())
    }
  }, [selectedStyles])

  const handleStyleToggle = (style: string) => {
    const newSelectedStyles = new Set(currentSelectedStyles)

    if (newSelectedStyles.has(style)) {
      newSelectedStyles.delete(style)
    } else {
      newSelectedStyles.add(style)
    }

    setInternalSelectedStyles(newSelectedStyles)
    onStylesChange(Array.from(newSelectedStyles))
  }

  const handleSelectAll = () => {
    if (currentSelectedStyles.size === availableStyles.length) {
      // 모두 선택된 상태면 모두 해제
      setInternalSelectedStyles(new Set())
      onStylesChange([])
    } else {
      // 모두 선택
      const allStyles = new Set(availableStyles)
      setInternalSelectedStyles(allStyles)
      onStylesChange(availableStyles)
    }
  }

  return (
    <StyleFilterContainer>
      <FilterHeader>
        <FilterTitle>스타일</FilterTitle>
        <FilterActions>
          <ActionButton onClick={handleSelectAll}>
            {selectedStyles.length === availableStyles.length
              ? '전체 해제'
              : '전체 선택'}
          </ActionButton>
        </FilterActions>
      </FilterHeader>

      <ScrollableBox>
        <StyleGrid>
          {availableStyles.map((style) => (
            <StyleTag
              key={style}
              isSelected={currentSelectedStyles.has(style)}
              onClick={() => handleStyleToggle(style)}
            >
              {style}
            </StyleTag>
          ))}
        </StyleGrid>
      </ScrollableBox>
    </StyleFilterContainer>
  )
}

const StyleFilterContainer = styled.div`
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
  border-radius: 8px;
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

const StyleGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
  max-width: 280px;
`

const ScrollableBox = styled.div`
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid #374151;
  border-radius: 8px;
  padding: 8px 20px;
  background: #0f1115;
  margin: 0 auto;
  width: 100%;
  max-width: 280px;
`

const StyleTag = styled.button<{ isSelected: boolean }>`
  padding: 6px 12px;
  border: 1px solid
    ${(props) => (props.isSelected ? '#a8e840' : 'rgba(255, 255, 255, 0.3)')};
  border-radius: 12px;
  background: ${(props) =>
    props.isSelected ? 'rgba(168, 232, 64, 0.15)' : 'transparent'};
  color: ${(props) =>
    props.isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.9)'};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 36px;
  min-width: 120px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #a8e840;
    background: ${(props) =>
      props.isSelected
        ? 'rgba(168, 232, 64, 0.22)'
        : 'rgba(255, 255, 255, 0.06)'};
  }
`
