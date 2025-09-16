import { useState } from 'react'
import styled from '@emotion/styled'

interface PriceRange {
  min: number
  max: number
}

interface PriceFilterProps {
  onPriceRangesChange: (ranges: PriceRange[]) => void
}

export default function PriceFilter({ onPriceRangesChange }: PriceFilterProps) {
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<Set<string>>(
    new Set(),
  )
  const [customPriceRange, setCustomPriceRange] = useState({
    min: 0,
    max: 99999,
  })

  const priceRangeMap: Record<string, PriceRange> = {
    'under-30k': { min: 0, max: 30000 },
    '30k-50k': { min: 30000, max: 50000 },
    '50k-80k': { min: 50000, max: 80000 },
    '80k-100k': { min: 80000, max: 100000 },
    'over-100k': { min: 100000, max: 999999 },
  }

  const handlePriceRangeSelect = (range: string) => {
    const newSelectedRanges = new Set(selectedPriceRanges)

    if (range === 'custom') {
      // 직접 입력을 선택하는 경우
      if (newSelectedRanges.has('custom')) {
        // 이미 선택되어 있으면 해제
        newSelectedRanges.delete('custom')
      } else {
        // 다른 모든 선택을 해제하고 직접 입력만 선택
        newSelectedRanges.clear()
        newSelectedRanges.add('custom')
      }
    } else {
      // 가격대를 선택하는 경우
      if (newSelectedRanges.has(range)) {
        // 이미 선택된 범위면 제거
        newSelectedRanges.delete(range)
      } else {
        // 직접 입력이 선택되어 있으면 해제하고 가격대 선택
        newSelectedRanges.delete('custom')
        newSelectedRanges.add(range)
      }
    }

    setSelectedPriceRanges(newSelectedRanges)

    // 선택된 범위들을 PriceRange 배열로 변환
    const selectedRanges: PriceRange[] = Array.from(newSelectedRanges)
      .filter((rangeKey) => rangeKey !== 'custom')
      .map((rangeKey) => priceRangeMap[rangeKey])

    // 커스텀 범위가 선택되어 있으면 추가
    if (newSelectedRanges.has('custom')) {
      selectedRanges.push(customPriceRange)
    }

    onPriceRangesChange(selectedRanges)
  }

  const handleCustomPriceChange = (field: 'min' | 'max', value: number) => {
    let newRange = { ...customPriceRange, [field]: value }

    // 최솟값이 최댓값을 넘지 않도록 검증
    if (field === 'min' && value > customPriceRange.max) {
      newRange = { min: value, max: value }
    } else if (field === 'max' && value < customPriceRange.min) {
      newRange = { min: customPriceRange.min, max: customPriceRange.min }
    }

    setCustomPriceRange(newRange)

    // 커스텀 범위가 선택되어 있으면 업데이트된 범위를 포함하여 전달
    if (selectedPriceRanges.has('custom')) {
      const selectedRanges: PriceRange[] = Array.from(selectedPriceRanges)
        .filter((rangeKey) => rangeKey !== 'custom')
        .map((rangeKey) => priceRangeMap[rangeKey])
      selectedRanges.push(newRange)
      onPriceRangesChange(selectedRanges)
    }
  }

  return (
    <PriceFilterContainer>
      <PriceButtons>
        <PriceButton
          isActive={selectedPriceRanges.has('under-30k')}
          onClick={() => handlePriceRangeSelect('under-30k')}
        >
          ~3만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRanges.has('30k-50k')}
          onClick={() => handlePriceRangeSelect('30k-50k')}
        >
          3만원~5만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRanges.has('50k-80k')}
          onClick={() => handlePriceRangeSelect('50k-80k')}
        >
          5만원~8만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRanges.has('80k-100k')}
          onClick={() => handlePriceRangeSelect('80k-100k')}
        >
          8만원~10만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRanges.has('over-100k')}
          onClick={() => handlePriceRangeSelect('over-100k')}
        >
          10만원~
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRanges.has('custom')}
          onClick={() => handlePriceRangeSelect('custom')}
        >
          직접 입력
        </PriceButton>
      </PriceButtons>

      {selectedPriceRanges.has('custom') && (
        <CustomPriceRange>
          <PriceLabel>가격 범위</PriceLabel>
          <PriceInput
            type="number"
            placeholder="최소"
            min="0"
            max={customPriceRange.max}
            value={customPriceRange.min || ''}
            onChange={(e) =>
              handleCustomPriceChange('min', parseInt(e.target.value) || 0)
            }
          />
          <PriceLabel>~</PriceLabel>
          <PriceInput
            type="number"
            placeholder="최대"
            min={customPriceRange.min}
            value={customPriceRange.max === 99999 ? '' : customPriceRange.max}
            onChange={(e) =>
              handleCustomPriceChange('max', parseInt(e.target.value) || 99999)
            }
          />
          <PriceLabel>원</PriceLabel>
        </CustomPriceRange>
      )}
    </PriceFilterContainer>
  )
}

const PriceFilterContainer = styled.div`
  padding: 20px 0;
  margin-bottom: 30px;
`

const PriceButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`

const PriceButton = styled.button<{ isActive: boolean }>`
  padding: 8px 16px;
  border: 1px solid ${(props) => (props.isActive ? '#6c757d' : '#e9ecef')};
  border-radius: 20px;
  background: ${(props) => (props.isActive ? '#6c757d' : 'white')};
  color: ${(props) => (props.isActive ? 'white' : '#666')};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #6c757d;
    color: ${(props) => (props.isActive ? 'white' : '#6c757d')};
    background: ${(props) => (props.isActive ? '#5a6268' : '#f8f9fa')};
  }
`

const CustomPriceRange = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
`

const PriceInput = styled.input`
  width: 100px;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  text-align: center;
  background: white;

  &:focus {
    outline: none;
    border-color: #6c757d;
    box-shadow: 0 0 0 2px rgba(108, 117, 125, 0.1);
  }
`

const PriceLabel = styled.span`
  font-size: 14px;
  color: #666;
  font-weight: 500;
`
