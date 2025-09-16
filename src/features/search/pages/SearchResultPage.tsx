import { useState, useRef, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import ClothesDetailModal from '@/common/clothes_detail/pages/ClothesDetailModal'
import type { ClothesData } from '@/common/clothes_detail/types/clothes'
import PopularSearchList from '@/features/search/components/PopularSearchList'
import RecommSearchList from '@/features/search/components/RecommSearchList'
import PriceFilter from '@/features/search/components/PriceFilter'
import SortFilter, {
  type SortOption,
} from '@/features/search/components/SortFilter'
import ProductCard from '@/common/components/ProductCard'
import type { Product } from '@/common/components/ProductCard'

export default function SearchResultPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState<'price' | 'sort' | null>(
    null,
  )
  const [priceRanges, setPriceRanges] = useState<
    { min: number; max: number }[]
  >([])
  const [sortOption, setSortOption] = useState<SortOption | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<ClothesData | null>(
    null,
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set())
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  const query = searchParams.get('q') || ''

  useEffect(() => {
    setSearchValue(query)
    // 현재 검색어를 최근 검색어에 추가
    if (query && !recentSearches.includes(query)) {
      const newRecentSearches = [query, ...recentSearches].slice(0, 5) // 최대 5개
      setRecentSearches(newRecentSearches)
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))

      // 커스텀 이벤트 발생시켜 다른 컴포넌트에 알림
      window.dispatchEvent(new CustomEvent('recentSearchesUpdated'))
    }
  }, [query, recentSearches])

  useEffect(() => {
    // localStorage에서 최근 검색어 불러오기
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // localStorage 변경 감지하여 최근 검색어 동기화
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('recentSearches')
      if (saved) {
        setRecentSearches(JSON.parse(saved))
      }
    }

    // 다른 탭에서의 변경 감지
    window.addEventListener('storage', handleStorageChange)

    // 같은 탭에서의 변경 감지를 위한 커스텀 이벤트
    window.addEventListener('recentSearchesUpdated', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('recentSearchesUpdated', handleStorageChange)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchExpanded(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim()) {
      // 최근 검색어에 추가
      const newRecentSearches = [
        searchTerm.trim(),
        ...recentSearches.filter((s) => s !== searchTerm.trim()),
      ].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))

      // 커스텀 이벤트 발생시켜 다른 컴포넌트에 알림
      window.dispatchEvent(new CustomEvent('recentSearchesUpdated'))

      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
      setIsSearchExpanded(false)
    }
  }

  const handleSearchInputClick = () => {
    setIsSearchExpanded(true)
  }

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const handleSearchInputKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Enter') {
      handleSearch(searchValue)
    }
  }

  const handleSearchFromDropdown = (searchTerm: string) => {
    handleSearch(searchTerm)
  }

  const handleDeleteRecentSearch = (
    searchToDelete: string,
    e: React.MouseEvent,
  ) => {
    e.stopPropagation()
    const newRecentSearches = recentSearches.filter(
      (search) => search !== searchToDelete,
    )
    setRecentSearches(newRecentSearches)
    localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))

    // 커스텀 이벤트 발생시켜 다른 컴포넌트에 알림
    window.dispatchEvent(new CustomEvent('recentSearchesUpdated'))
  }

  const handlePriceRangesChange = (ranges: { min: number; max: number }[]) => {
    setPriceRanges(ranges)
  }

  const handleSortChange = (sort: SortOption | null) => {
    setSortOption(sort)
  }

  // ClothesData를 Product 타입으로 변환
  const convertToProduct = (clothesData: ClothesData): Product => ({
    id: clothesData.id,
    name: clothesData.name,
    brand: clothesData.brand,
    price: clothesData.price,
    imageUrl: clothesData.imageUrl,
    liked: likedProducts.has(parseInt(clothesData.id)),
  })

  // 검색 결과용 목데이터
  const mockResults: ClothesData[] = [
    {
      id: '1',
      brand: 'Minimalist Co.',
      name: '베이직 라운드 니트',
      price: 49000,
      productUrl: 'https://example.com/1',
      tags: ['top'],
      imageUrl:
        'https://via.placeholder.com/300x400/f0e4d9/333333?text=Product+1',
    },
    {
      id: '2',
      brand: 'Urban Style',
      name: '슬림핏 데님 팬츠',
      price: 68000,
      productUrl: 'https://example.com/2',
      tags: ['pants'],
      imageUrl:
        'https://via.placeholder.com/300x400/c7d3d9/333333?text=Product+2',
    },
    {
      id: '3',
      brand: 'Comfy Wear',
      name: '오버사이즈 니트',
      price: 55000,
      productUrl: 'https://example.com/3',
      tags: ['top'],
      imageUrl:
        'https://via.placeholder.com/300x400/e3e3e3/333333?text=Product+3',
    },
    {
      id: '4',
      brand: 'Heritage Label',
      name: '클래식 트렌치 코트',
      price: 189000,
      productUrl: 'https://example.com/4',
      tags: ['outer'],
      imageUrl:
        'https://via.placeholder.com/300x400/a3b18a/ffffff?text=Product+4',
    },
    {
      id: '5',
      brand: 'Modern Fit',
      name: '와이드 니트',
      price: 72000,
      productUrl: 'https://example.com/5',
      tags: ['pants'],
      imageUrl:
        'https://via.placeholder.com/300x400/9b9b9b/ffffff?text=Product+5',
    },
    {
      id: '6',
      brand: 'Cozy Moments',
      name: '롱 가디건',
      price: 85000,
      productUrl: 'https://example.com/6',
      tags: ['outer'],
      imageUrl:
        'https://via.placeholder.com/300x400/d4a373/ffffff?text=Product+6',
    },
    {
      id: '7',
      brand: 'Stripe Co.',
      name: '스트라이프 셔츠',
      price: 45000,
      productUrl: 'https://example.com/7',
      tags: ['top'],
      imageUrl:
        'https://via.placeholder.com/300x400/8d99ae/ffffff?text=Product+7',
    },
    {
      id: '8',
      brand: 'Chic Look',
      name: '플리츠 스커트',
      price: 58000,
      productUrl: 'https://example.com/8',
      tags: ['bottom'],
      imageUrl:
        'https://via.placeholder.com/300x400/edae49/ffffff?text=Product+8',
    },
    {
      id: '9',
      brand: 'Winter Warm',
      name: '숏패딩',
      price: 125000,
      productUrl: 'https://example.com/9',
      tags: ['outer'],
      imageUrl:
        'https://via.placeholder.com/300x400/2b2d42/ffffff?text=Product+9',
    },
    {
      id: '10',
      brand: 'Everyday Comfort',
      name: '스탠다드 맨투맨',
      price: 39000,
      productUrl: 'https://example.com/10',
      tags: ['top'],
      imageUrl:
        'https://via.placeholder.com/300x400/4a4e69/ffffff?text=Product+10',
    },
  ]

  const filteredResults = mockResults
    .filter(
      (item) =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.brand.toLowerCase().includes(query.toLowerCase()),
    )
    .filter((item) => {
      // 가격 범위가 선택되지 않았으면 모든 상품 표시
      if (priceRanges.length === 0) {
        return true
      }

      // 선택된 가격 범위 중 하나라도 해당하면 표시
      return priceRanges.some(
        (range) => item.price >= range.min && item.price <= range.max,
      )
    })
    .sort((a, b) => {
      if (!sortOption) return 0

      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name, 'ko')
        case 'name-desc':
          return b.name.localeCompare(a.name, 'ko')
        case 'price-high':
          return b.price - a.price
        case 'price-low':
          return a.price - b.price
        default:
          return 0
      }
    })

  const filters = [
    { key: 'price', label: '가격별' },
    { key: 'sort', label: '정렬' },
  ]

  const handleProductClick = (product: ClothesData) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleToggleLike = (productId: string) => {
    const id = parseInt(productId)
    setLikedProducts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <Container>
      {/* 검색바 */}
      <SearchBar ref={searchRef} isExpanded={isSearchExpanded}>
        <SearchInput
          type="text"
          value={searchValue}
          onClick={handleSearchInputClick}
          onChange={handleSearchInputChange}
          onKeyDown={handleSearchInputKeyDown}
          placeholder="검색어를 입력하세요"
        />
        <SearchIcon onClick={() => handleSearch(searchValue)}>🔍︎</SearchIcon>

        {isSearchExpanded && (
          <SearchDropdown>
            {/* 최근 검색어 */}
            {recentSearches.length > 0 && (
              <>
                <SectionTitle>최근 검색어</SectionTitle>
                <RecentSearches>
                  {recentSearches.map((search, index) => (
                    <RecentSearchTag
                      key={index}
                      onClick={() => handleSearchFromDropdown(search)}
                    >
                      <RecentSearchText>{search}</RecentSearchText>
                      <DeleteButton
                        onClick={(e) => handleDeleteRecentSearch(search, e)}
                      >
                        ×
                      </DeleteButton>
                    </RecentSearchTag>
                  ))}
                </RecentSearches>
              </>
            )}

            <TwoColumnLayout>
              <Column>
                <SectionTitle>추천 검색어</SectionTitle>
                <RecommSearchList onSearch={handleSearchFromDropdown} />
              </Column>

              <Column>
                <SectionTitle>실시간 순위</SectionTitle>
                <PopularSearchList onSearch={handleSearchFromDropdown} />
              </Column>
            </TwoColumnLayout>
          </SearchDropdown>
        )}
      </SearchBar>

      {/* 검색 결과 헤더 */}
      <SearchHeader>
        <SearchTitle>
          "{query}" 검색 결과 ({filteredResults.length}개)
        </SearchTitle>
      </SearchHeader>

      {/* 필터 탭 */}
      <FilterTabs>
        {filters.map((filterItem) => (
          <FilterTab
            key={filterItem.key}
            isActive={activeFilter === filterItem.key}
            onClick={() =>
              setActiveFilter(
                activeFilter === filterItem.key
                  ? null
                  : (filterItem.key as 'price' | 'sort'),
              )
            }
          >
            {filterItem.label}
          </FilterTab>
        ))}
      </FilterTabs>

      {/* 가격 필터 */}
      {activeFilter === 'price' && (
        <PriceFilter onPriceRangesChange={handlePriceRangesChange} />
      )}

      {/* 정렬 필터 */}
      {activeFilter === 'sort' && (
        <SortFilter onSortChange={handleSortChange} />
      )}

      {/* 현재 적용된 필터 표시 */}
      {(priceRanges.length > 0 || sortOption) && (
        <ActiveFilters>
          <FilterLabel>적용된 필터:</FilterLabel>
          <FilterTags>
            {priceRanges.map((range, index) => (
              <FilterTag key={`price-${index}`}>
                가격: {range.min.toLocaleString()}~{range.max.toLocaleString()}
                원
                <RemoveFilterButton
                  onClick={() => {
                    const newRanges = priceRanges.filter((_, i) => i !== index)
                    setPriceRanges(newRanges)
                    handlePriceRangesChange(newRanges)
                  }}
                >
                  ×
                </RemoveFilterButton>
              </FilterTag>
            ))}
            {sortOption && (
              <FilterTag>
                정렬:{' '}
                {(sortOption === 'name-asc' && '이름순 (가나다)') ||
                  (sortOption === 'name-desc' && '이름순 (하파타)') ||
                  (sortOption === 'price-high' && '고가순') ||
                  (sortOption === 'price-low' && '저가순')}
                <RemoveFilterButton
                  onClick={() => {
                    setSortOption(null)
                    handleSortChange(null)
                  }}
                >
                  ×
                </RemoveFilterButton>
              </FilterTag>
            )}
          </FilterTags>
        </ActiveFilters>
      )}

      {/* 검색 결과 */}
      {filteredResults.length > 0 ? (
        <ResultsGrid>
          {filteredResults.map((item) => (
            <ProductCard
              key={item.id}
              product={convertToProduct(item)}
              onToggleLike={(id) => handleToggleLike(id)}
              onClick={() => handleProductClick(item)}
            />
          ))}
        </ResultsGrid>
      ) : (
        <NoResults>
          <NoResultsTitle>검색 결과가 없습니다</NoResultsTitle>
          <NoResultsText>다른 검색어로 다시 시도해보세요</NoResultsText>
        </NoResults>
      )}

      {/* 상품 상세 모달 */}
      {selectedProduct && (
        <ClothesDetailModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          data={selectedProduct}
        />
      )}
    </Container>
  )
}

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`

const SearchBar = styled.div<{ isExpanded: boolean }>`
  position: relative;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 30px;
  border: 2px solid ${(props) => (props.isExpanded ? '#007bff' : '#e9ecef')};
  border-radius: 25px;
  background: white;
  transition: border-color 0.2s ease;
`

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 50px 12px 20px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  outline: none;
  background: transparent;
`

const SearchIcon = styled.div`
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  cursor: pointer;
  color: #666;
  transition: color 0.2s ease;

  &:hover {
    color: #007bff;
  }
`

const SearchDropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  margin-top: 8px;
  padding: 20px;
`

const SectionTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px 0;
`

const RecentSearches = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`

const RecentSearchTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #e9ecef;
    border-color: #dee2e6;
  }
`

const RecentSearchText = styled.span`
  font-size: 14px;
  color: #333;
`

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  padding: 0;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &:hover {
    background: #dee2e6;
    color: #666;
  }
`

const TwoColumnLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
`

const SearchHeader = styled.div`
  margin-bottom: 30px;
  text-align: center;
`

const SearchTitle = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0;
`

const FilterTabs = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e9ecef;
`

const FilterTab = styled.button<{ isActive: boolean }>`
  padding: 12px 0;
  border: none;
  background: none;
  font-size: 16px;
  font-weight: 500;
  color: ${(props) => (props.isActive ? '#007bff' : '#666')};
  cursor: pointer;
  border-bottom: 2px solid
    ${(props) => (props.isActive ? '#007bff' : 'transparent')};
  transition: all 0.2s ease;

  &:hover {
    color: #007bff;
  }
`

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
`

const NoResults = styled.div`
  text-align: center;
  padding: 60px 20px;
`

const NoResultsTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 10px 0;
`

const NoResultsText = styled.p`
  font-size: 16px;
  color: #666;
  margin: 0;
`

const ActiveFilters = styled.div`
  margin-bottom: 20px;
  padding: 16px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
`

const FilterLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #495057;
  margin-bottom: 8px;
  display: block;
`

const FilterTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

const FilterTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #6c757d;
  color: white;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
`

const RemoveFilterButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  padding: 0;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`
