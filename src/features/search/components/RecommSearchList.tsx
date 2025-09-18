import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  SearchItem,
  RankNumber,
  SearchText,
  ListContainer,
} from './SearchItemStyles'

interface RecommSearchListProps {
  onSearch?: (query: string) => void
}

export default function RecommSearchList({ onSearch }: RecommSearchListProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const navigate = useNavigate()

  // 추천 검색어 데이터 (향후 API로 대체 가능)
  const recommendedSearches = [
    '봄 코디 추천',
    '데이트룩',
    '캐주얼 스타일',
    '비즈니스 캐주얼',
    '주말 나들이룩',
  ]

  const handleSearchClick = (searchTerm: string) => {
    try {
      if (onSearch) {
        onSearch(searchTerm)
      } else {
        navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
      }
    } catch (error) {
      console.error('Error handling search click:', error)
      // 에러 발생 시 기본 동작 수행
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
    }
  }

  return (
    <ListContainer>
      {recommendedSearches.map((search, index) => (
        <SearchItem
          key={index}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => handleSearchClick(search)}
        >
          <RankNumber isHovered={hoveredIndex === index}>
            {index + 1}
          </RankNumber>
          <SearchText>{search}</SearchText>
        </SearchItem>
      ))}
    </ListContainer>
  )
}
