/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useCallback, useEffect } from 'react'
import ProductCard from '@/common/components/ProductCard'
import ClothesDetailModal from '@/common/clothes_detail/pages/ClothesDetailModal'
import {
  getPopularProducts,
  addToWishlist,
  getLikedProducts,
  type PopularProduct,
} from '@/features/hotitems/apis/hotItemsApi'
import { getProductDetail } from '@/common/clothes_detail/apis/clothesDetailApi'
import type { ClothesData } from '@/common/clothes_detail/types/clothes'

type CategoryType = 'upper' | 'lower'

const UPPER_CATEGORIES = [
  { key: 'hoodie', label: '후드' },
  { key: 'knitSweater', label: '니트' },
  { key: 'longSleeve', label: '긴팔' },
  { key: 'manToManSweat', label: '맨투맨' },
  { key: 'piqueCollarTee', label: '폴로' },
  { key: 'shirtBlouse', label: '셔츠' },
  { key: 'shortSleeve', label: '반팔' },
  { key: 'sleevelessTee', label: '민소매' },
]

const LOWER_CATEGORIES = [
  { key: 'cotton', label: '면' },
  { key: 'denim', label: '데님' },
  { key: 'leggings', label: '레깅스' },
  { key: 'short', label: '반바지' },
  { key: 'suit', label: '정장' },
  { key: 'training', label: '트레이닝' },
]

export default function HotItemsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>('upper')
  const [selectedSubCategory, setSelectedSubCategory] =
    useState<string>('hoodie')
  const [products, setProducts] = useState<PopularProduct[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<ClothesData | null>(
    null,
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [likedProductIds, setLikedProductIds] = useState<Set<string>>(new Set())

  const currentCategories =
    selectedCategory === 'upper' ? UPPER_CATEGORIES : LOWER_CATEGORIES

  // 찜한 상품 목록 가져오기
  const fetchLikedProducts = useCallback(async () => {
    try {
      const likedProducts = await getLikedProducts()
      const likedIds = new Set(likedProducts.map((item) => item.productId))
      setLikedProductIds(likedIds)
    } catch (err) {
      console.error('Error fetching liked products:', err)
    }
  }, [])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const categoryParam = `${selectedCategory}/${selectedSubCategory}`
      const response = await getPopularProducts(categoryParam, page, 12)
      if (response.success && response.data) {
        // 상품 목록에 찜한 상태 추가
        const productsWithLikedStatus =
          response.data.popularClothes.content.map((product) => ({
            ...product,
            isLiked: likedProductIds.has(product.productId),
          }))
        setProducts(productsWithLikedStatus)
        setTotalPages(response.data.popularClothes.totalPages)
      } else {
        setError(response.message || '상품을 불러오는데 실패했습니다.')
      }
    } catch (err) {
      console.error('Error fetching popular products:', err)
      setError('상품을 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }, [selectedCategory, selectedSubCategory, page, likedProductIds])

  // 컴포넌트 마운트 시 찜한 상품 목록 가져오기
  useEffect(() => {
    fetchLikedProducts()
  }, [fetchLikedProducts])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category)
    setPage(0)
    // 카테고리 변경 시 첫 번째 하위 카테고리로 설정
    const firstSubCategory = category === 'upper' ? 'hoodie' : 'cotton'
    setSelectedSubCategory(firstSubCategory)
  }

  const handleSubCategoryChange = (subCategory: string) => {
    setSelectedSubCategory(subCategory)
    setPage(0)
  }

  const handleProductClick = async (productId: string) => {
    try {
      const response = await getProductDetail(productId)

      if (response.success && response.data) {
        const clothesData: ClothesData = {
          id: response.data.productId,
          brand: response.data.productBrand,
          name: response.data.productName,
          price: response.data.productPrice,
          productUrl: response.data.productUrl,
          tags: response.data.styleList,
          imageUrl: response.data.productImageUrl,
        }
        setSelectedProduct(clothesData)
        setIsModalOpen(true)
      }
    } catch (err) {
      console.error('Error fetching product detail:', err)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
  }

  const handleToggleLike = async (productId: string) => {
    try {
      const response = await addToWishlist(productId)
      if (response.status === 200) {
        // 찜한 상품 목록 업데이트
        setLikedProductIds((prev) => {
          const newSet = new Set(prev)
          if (newSet.has(productId)) {
            newSet.delete(productId)
          } else {
            newSet.add(productId)
          }
          return newSet
        })

        // 상품 목록의 하트 상태 업데이트
        setProducts((prev) =>
          prev.map((p) =>
            p.productId === productId ? { ...p, isLiked: !p.isLiked } : p,
          ),
        )
      }
    } catch (error) {
      console.error('찜하기/찜 취소 처리 중 오류 발생:', error)
    }
  }

  return (
    <div css={containerStyle}>
      <h1 css={titleStyle}>인기 상품</h1>

      {/* 상의/하의 카테고리 탭 */}
      <div css={categoryTabsStyle}>
        <button
          css={[
            categoryTabStyle,
            selectedCategory === 'upper' && activeCategoryTabStyle,
          ]}
          onClick={() => handleCategoryChange('upper')}
        >
          상의
        </button>
        <button
          css={[
            categoryTabStyle,
            selectedCategory === 'lower' && activeCategoryTabStyle,
          ]}
          onClick={() => handleCategoryChange('lower')}
        >
          하의
        </button>
      </div>

      {/* 하위 카테고리 버튼들 */}
      <div css={subCategoryContainerStyle}>
        {currentCategories.map((category) => (
          <button
            key={category.key}
            css={[
              subCategoryButtonStyle,
              selectedSubCategory === category.key &&
                activeSubCategoryButtonStyle,
            ]}
            onClick={() => handleSubCategoryChange(category.key)}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* 로딩 및 에러 상태 */}
      {loading && <div css={loadingStyle}>로딩 중...</div>}
      {error && <div css={errorStyle}>{error}</div>}

      {/* 상품 리스트 */}
      {!loading && !error && (
        <>
          <div css={productGridStyle}>
            {products.map((product) => (
              <ProductCard
                key={product.productId}
                product={{
                  id: product.productId,
                  name: product.productName,
                  brand: product.productBrand,
                  price: product.productPrice,
                  imageUrl: product.productImageUrl,
                  liked: product.isLiked,
                }}
                onClick={handleProductClick}
                onToggleLike={handleToggleLike}
              />
            ))}
          </div>

          {/* 페이지네이션 */}
          {totalPages > 1 && (
            <div css={paginationStyle}>
              {(() => {
                const groupSize = 10 // 한 번에 보여줄 페이지 수
                const currentGroup = Math.floor(page / groupSize) // 현재 그룹 인덱스
                const startPage = currentGroup * groupSize
                const endPage = Math.min(startPage + groupSize, totalPages)

                return (
                  <>
                    {/* 이전 그룹 버튼 */}
                    {startPage > 0 && (
                      <button
                        css={pageButtonStyle}
                        onClick={() => handlePageChange(startPage - 1)}
                      >
                        &lt;
                      </button>
                    )}

                    {/* 현재 그룹의 페이지 버튼들 */}
                    {Array.from({ length: endPage - startPage }, (_, i) => {
                      const pageIndex = startPage + i
                      return (
                        <button
                          key={pageIndex}
                          css={[
                            pageButtonStyle,
                            page === pageIndex && activePageButtonStyle,
                          ]}
                          onClick={() => handlePageChange(pageIndex)}
                        >
                          {pageIndex + 1}
                        </button>
                      )
                    })}

                    {/* 다음 그룹 버튼 */}
                    {endPage < totalPages && (
                      <button
                        css={pageButtonStyle}
                        onClick={() => handlePageChange(endPage)}
                      >
                        &gt;
                      </button>
                    )}
                  </>
                )
              })()}
            </div>
          )}
        </>
      )}

      {/* 상품 상세 모달 */}
      {selectedProduct && (
        <ClothesDetailModal
          open={isModalOpen}
          onClose={handleCloseModal}
          data={selectedProduct}
        />
      )}
    </div>
  )
}

const containerStyle = css`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`

const titleStyle = css`
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
`

const categoryTabsStyle = css`
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
  border-bottom: 2px solid #f0f0f0;
`

const categoryTabStyle = css`
  padding: 12px 24px;
  border: none;
  background: transparent;
  font-size: 18px;
  font-weight: 600;
  color: #666;
  cursor: pointer;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;

  &:hover {
    color: #333;
  }
`

const activeCategoryTabStyle = css`
  color: #333;
  border-bottom-color: #333;
`

const subCategoryContainerStyle = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 30px;
`

const subCategoryButtonStyle = css`
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #333;
    color: #333;
  }
`

const activeSubCategoryButtonStyle = css`
  background: #333;
  color: #fff;
  border-color: #333;
`

const loadingStyle = css`
  text-align: center;
  padding: 40px;
  font-size: 16px;
  color: #666;
`

const errorStyle = css`
  text-align: center;
  padding: 40px;
  font-size: 16px;
  color: #e03131;
`

const productGridStyle = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 16px;
  }
`

const paginationStyle = css`
  display: flex;
  justify-content: center;
  gap: 8px;
`

const pageButtonStyle = css`
  padding: 8px 12px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #333;
    color: #333;
  }
`

const activePageButtonStyle = css`
  background: #333;
  color: #fff;
  border-color: #333;
`
