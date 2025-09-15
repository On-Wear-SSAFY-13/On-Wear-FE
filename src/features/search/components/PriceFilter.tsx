import { useState } from 'react'
import styled from '@emotion/styled'

interface PriceFilterProps {
  onPriceRangeChange: (range: { min: number; max: number }) => void
}

export default function PriceFilter({ onPriceRangeChange }: PriceFilterProps) {
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(
    null,
  )
  const [priceRange, setPriceRange] = useState({ min: 0, max: 99999 })

  const handlePriceRangeSelect = (range: string) => {
    setSelectedPriceRange(range)

    switch (range) {
      case 'under-30k': {
        const range1 = { min: 0, max: 30000 }
        setPriceRange(range1)
        onPriceRangeChange(range1)
        break
      }
      case '30k-50k': {
        const range2 = { min: 30000, max: 50000 }
        setPriceRange(range2)
        onPriceRangeChange(range2)
        break
      }
      case '50k-80k': {
        const range3 = { min: 50000, max: 80000 }
        setPriceRange(range3)
        onPriceRangeChange(range3)
        break
      }
      case '80k-100k': {
        const range4 = { min: 80000, max: 100000 }
        setPriceRange(range4)
        onPriceRangeChange(range4)
        break
      }
      case 'over-100k': {
        const range5 = { min: 100000, max: 999999 }
        setPriceRange(range5)
        onPriceRangeChange(range5)
        break
      }
      case 'custom':
        // 커스텀 범위는 사용자가 직접 입력
        break
      default: {
        const defaultRange = { min: 0, max: 999999 }
        setPriceRange(defaultRange)
        onPriceRangeChange(defaultRange)
      }
    }
  }

  const handleCustomPriceChange = (field: 'min' | 'max', value: number) => {
    const newRange = { ...priceRange, [field]: value }
    setPriceRange(newRange)
    onPriceRangeChange(newRange)
  }

  return (
    <PriceFilterContainer>
      <PriceButtons>
        <PriceButton
          isActive={selectedPriceRange === 'under-30k'}
          onClick={() => handlePriceRangeSelect('under-30k')}
        >
          ~3만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRange === '30k-50k'}
          onClick={() => handlePriceRangeSelect('30k-50k')}
        >
          3만원~5만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRange === '50k-80k'}
          onClick={() => handlePriceRangeSelect('50k-80k')}
        >
          5만원~8만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRange === '80k-100k'}
          onClick={() => handlePriceRangeSelect('80k-100k')}
        >
          8만원~10만원
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRange === 'over-100k'}
          onClick={() => handlePriceRangeSelect('over-100k')}
        >
          10만원~
        </PriceButton>
        <PriceButton
          isActive={selectedPriceRange === 'custom'}
          onClick={() => handlePriceRangeSelect('custom')}
        >
          직접 입력
        </PriceButton>
      </PriceButtons>

      {selectedPriceRange === 'custom' && (
        <CustomPriceRange>
          <PriceLabel>가격 범위</PriceLabel>
          <PriceInput
            type="number"
            placeholder="최소"
            value={priceRange.min || ''}
            onChange={(e) =>
              handleCustomPriceChange('min', parseInt(e.target.value) || 0)
            }
          />
          <PriceLabel>~</PriceLabel>
          <PriceInput
            type="number"
            placeholder="최대"
            value={priceRange.max === 99999 ? '' : priceRange.max}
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
  border: 1px solid ${(props) => (props.isActive ? '#007bff' : '#e9ecef')};
  border-radius: 20px;
  background: ${(props) => (props.isActive ? '#007bff' : 'white')};
  color: ${(props) => (props.isActive ? 'white' : '#666')};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #007bff;
    color: ${(props) => (props.isActive ? 'white' : '#007bff')};
    background: ${(props) => (props.isActive ? '#0056b3' : '#f8f9ff')};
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
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.1);
  }
`

const PriceLabel = styled.span`
  font-size: 14px;
  color: #666;
  font-weight: 500;
`
