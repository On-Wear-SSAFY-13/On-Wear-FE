import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import PopularSearchList from '@/features/search/components/PopularSearchList'
import RecommSearchList from '@/features/search/components/RecommSearchList'
import ProductCard, { type Product } from '@/common/components/ProductCard'
import {
  searchProducts,
  type SearchProduct,
} from '@/features/search/apis/searchApi'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<SearchProduct[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const navigate = useNavigate()
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // localStorage에서 최근 검색어 불러오기
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // 컴포넌트 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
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

  if (!isOpen) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'Enter' && searchQuery.trim()) {
      handleSearch()
    }
  }

  // 검색어 입력 시 실시간 검색 (디바운싱 적용)
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)

    // 이전 타이머 취소
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    if (value.trim()) {
      // 300ms 후에 검색 실행
      searchTimeoutRef.current = setTimeout(() => {
        performSearch(value.trim())
      }, 300)
    } else {
      setSearchResults([])
      setIsSearching(false)
    }
  }

  // 검색 실행
  const performSearch = async (searchTerm: string) => {
    setIsSearching(true)
    try {
      const response = await searchProducts({
        keyword: searchTerm,
        page: 0,
        size: 8, // 모달에서는 8개만 표시
      })

      if (response.success) {
        setSearchResults(response.data.content)
      } else {
        setSearchResults([])
      }
    } catch (err) {
      console.error('Search error:', err)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleSearch = (query?: string) => {
    const searchTerm = query || searchQuery.trim()
    if (searchTerm) {
      // 최근 검색어에 추가
      const newRecentSearches = [
        searchTerm,
        ...recentSearches.filter((s) => s !== searchTerm),
      ].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))

      // 커스텀 이벤트 발생시켜 다른 컴포넌트에 알림
      window.dispatchEvent(new CustomEvent('recentSearchesUpdated'))

      navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
      onClose()
    }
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

  // 검색어 지우기 핸들러
  const handleClearSearch = () => {
    setSearchQuery('')
    setSearchResults([])
  }

  return (
    <ModalOverlay onClick={handleOverlayClick} onKeyDown={handleKeyDown}>
      <ModalContent>
        <ModalHeader>
          <SearchInput
            type="text"
            placeholder="검색어를 입력하세요"
            value={searchQuery}
            onChange={handleSearchInputChange}
            autoFocus
          />
          {searchQuery && (
            <CloseButton onClick={handleClearSearch}>×</CloseButton>
          )}
        </ModalHeader>

        <ModalBody>
          {searchQuery ? (
            <div>
              <SectionTitle>검색 결과</SectionTitle>
              {isSearching ? (
                <LoadingText>검색 중...</LoadingText>
              ) : searchResults.length > 0 ? (
                <SearchResultsGrid>
                  {searchResults.map((product) => (
                    <ProductCard
                      key={product.productId}
                      product={product as Product}
                      onClick={() => {
                        navigate(
                          `/search?q=${encodeURIComponent(product.productName)}`,
                        )
                        onClose()
                      }}
                    />
                  ))}
                </SearchResultsGrid>
              ) : (
                <NoResultsText>검색 결과가 없습니다</NoResultsText>
              )}
            </div>
          ) : (
            <>
              {/* 최근 검색어 */}
              {recentSearches.length > 0 && (
                <>
                  <SectionTitle>최근 검색어</SectionTitle>
                  <RecentSearches>
                    {recentSearches.map((search, index) => (
                      <RecentSearchTag
                        key={index}
                        onClick={() => handleSearch(search)}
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
                  <RecommSearchList onSearch={handleSearch} />
                </Column>

                <Column>
                  <SectionTitle>실시간 순위</SectionTitle>
                  <PopularSearchList onSearch={handleSearch} />
                </Column>
              </TwoColumnLayout>
            </>
          )}
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  )
}

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 100px;
`

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  width: 95%;
  max-width: 800px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  animation: slideDown 0.2s ease-out;

  /* 스크롤바 스타일링 */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 0 8px 8px 0;
  }

  &::-webkit-scrollbar-thumb {
    background: #e9ecef;
    border-radius: 4px;
    border: 2px solid white;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #dee2e6;
  }

  /* Firefox용 스크롤바 스타일링 */
  scrollbar-width: thin;
  scrollbar-color: #e9ecef transparent;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

const ModalHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: #333;
  background: transparent;

  &::placeholder {
    color: #999;
  }
`

const CloseButton = styled.div`
  font-size: 20px;
  color: #999;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    color: #333;
    background-color: #f5f5f5;
    transform: scale(1.1);
  }
`

const ModalBody = styled.div`
  padding: 20px 24px;
`

const SectionTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #666;
  margin: 0 0 8px 0;
`

const TwoColumnLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
`

const RecentSearches = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`

const RecentSearchTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 13px;
  color: #333;
  &:hover {
    background-color: #e9ecef;
    border-color: #dee2e6;
  }
`

const RecentSearchText = styled.span`
  font-size: 13px;
  color: #333;
`

const DeleteButton = styled.span`
  color: #666;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
  line-height: 1;
  &:hover {
    color: #ff6b6b;
  }
`

const LoadingText = styled.p`
  font-size: 14px;
  color: #666;
  margin: 10px 0;
  text-align: center;
`

const NoResultsText = styled.p`
  font-size: 14px;
  color: #666;
  margin: 10px 0;
  text-align: center;
`

const SearchResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 16px;
`
