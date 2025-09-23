/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useEffect, useCallback } from 'react'
import { ChevronUp } from 'lucide-react'
import CategoryTabs from '@/features/hotitems/components/CategoryTabs'
import ProductCardSkeleton from '@/common/components/ProductCardSkeleton'
import CategorySection from '@/features/hotitems/components/CategorySection'
import ClothesDetailModal from '@/common/clothes_detail/pages/ClothesDetailModal'
import {
  getPopularProducts,
  addToWishlist,
  getLikedProducts,
  sendUserMetrics,
  type PopularProduct,
} from '@/features/hotitems/apis/hotItemsApi'
import { getProductDetail } from '@/common/clothes_detail/apis/clothesDetailApi'
import type { ClothesData } from '@/common/clothes_detail/types/clothes'
import { useAuthStore } from '@/common/auth'
import NeedLoginToast from '@/common/components/NeedLoginToast'

type CategoryType = 'upper' | 'lower'

type LikeActionLog = {
  userId: number
  timestamp: string
  actionType: 'like' | 'unlike'
  productId: string | null
  searchTerm: string | null
}

const UPPER_CATEGORIES = [
  { key: 'hoodie', label: 'Hoodie' },
  { key: 'knitSweater', label: 'Knit' },
  { key: 'longSleeve', label: 'Long Sleeve' },
  { key: 'manToManSweat', label: 'Sweatshirt' },
  { key: 'piqueCollarTee', label: 'Polo' },
  { key: 'shirtBlouse', label: 'Shirt' },
  { key: 'shortSleeve', label: 'Short Sleeve' },
  { key: 'sleevelessTee', label: 'Sleeveless' },
]

const LOWER_CATEGORIES = [
  { key: 'cotton', label: 'Cotton' },
  { key: 'denim', label: 'Denim' },
  { key: 'leggings', label: 'Leggings' },
  { key: 'short', label: 'Shorts' },
  { key: 'suit', label: 'Suit' },
  { key: 'training', label: 'Training' },
]

interface CategoryProducts {
  [key: string]: {
    products: PopularProduct[]
    page: number
    totalPages: number
    loading: boolean
    error: string | null
  }
}

export default function HotItemsPage() {
  const { member, isLoggedIn } = useAuthStore()
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>('upper')
  const [categoryProducts, setCategoryProducts] = useState<CategoryProducts>({})
  const [selectedProduct, setSelectedProduct] = useState<ClothesData | null>(
    null,
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [likedProductIds, setLikedProductIds] = useState<Set<string>>(new Set())
  const [likedProductsLoaded, setLikedProductsLoaded] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('upper/hoodie')
  const [showLoginToast, setShowLoginToast] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showScrollToTop, setShowScrollToTop] = useState(false)
  // 단일 섹션 렌더링으로 스크롤/관찰 상태 제거

  // 컴포넌트 마운트 시 찜한 상품 목록 가져오기 (로그인 상태일 때만)
  useEffect(() => {
    const fetchLikedProducts = async () => {
      // 로그인 상태가 아닐 때는 찜 목록을 빈 상태로 초기화
      if (!isLoggedIn) {
        setLikedProductIds(new Set())
        setLikedProductsLoaded(true)
        return
      }

      try {
        const likedProducts = await getLikedProducts()
        const likedIds = new Set(likedProducts.map((item) => item.productId))
        setLikedProductIds(likedIds)
        setLikedProductsLoaded(true)

        // 메인페이지와 동일하게 초기 로드 시에는 세션스토리지에 저장하지 않음
        // 찜하기 액션 시에만 세션스토리지에 로그 저장
      } catch (err) {
        console.error('Error fetching liked products:', err)
        setLikedProductsLoaded(true)
      }
    }

    fetchLikedProducts()
  }, [isLoggedIn, member?.memberId])

  // 스크롤 감지하여 맨 위로 가기 버튼 표시/숨김
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      setShowScrollToTop(scrollTop > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // 특정 카테고리의 상품 가져오기
  const fetchCategoryProducts = useCallback(
    async (
      category: CategoryType,
      subCategory: string,
      page: number = 0,
      append: boolean = false,
    ) => {
      const categoryKey = `${category}/${subCategory}`

      // 무한 스크롤을 위한 페이지 정규화 (0-9 범위)
      const normalizedPage = ((page % 10) + 10) % 10

      // 로딩 상태 설정 (첫 로드가 아닌 경우에만)
      if (!append) {
        setCategoryProducts((prev) => ({
          ...prev,
          [categoryKey]: {
            ...prev[categoryKey],
            loading: true,
            error: null,
          },
        }))
      }

      try {
        const response = await getPopularProducts(
          categoryKey,
          normalizedPage,
          20,
        )
        if (response.success && response.data) {
          const productsWithLikedStatus =
            response.data.popularClothes.content.map((product) => ({
              ...product,
              liked: likedProductIds.has(product.productId),
            }))

          setCategoryProducts((prev) => ({
            ...prev,
            [categoryKey]: {
              products: append
                ? [
                    ...(prev[categoryKey]?.products || []),
                    ...productsWithLikedStatus,
                  ]
                : productsWithLikedStatus,
              page: normalizedPage,
              totalPages: Math.min(response.data.popularClothes.totalPages, 10), // 최대 10페이지로 제한
              loading: false,
              error: null,
            },
          }))
        } else {
          setCategoryProducts((prev) => ({
            ...prev,
            [categoryKey]: {
              ...prev[categoryKey],
              loading: false,
              error: response.message || '상품을 불러오는데 실패했습니다.',
            },
          }))
        }
      } catch (err) {
        console.error('Error fetching popular products:', err)
        setCategoryProducts((prev) => ({
          ...prev,
          [categoryKey]: {
            ...prev[categoryKey],
            loading: false,
            error: '상품을 불러오는데 실패했습니다.',
          },
        }))
      }
    },
    [likedProductIds],
  )

  // 선택된 카테고리의 활성 하위 카테고리만 로드
  useEffect(() => {
    const loadActiveSubCategory = async () => {
      if (!likedProductsLoaded) return

      const [category, subCategory] = activeSection.split('/') as [
        CategoryType,
        string,
      ]
      const categoryKey = `${category}/${subCategory}`

      // 이미 로드되어 있으면 스킵
      if (categoryProducts[categoryKey]?.products?.length) {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      try {
        await fetchCategoryProducts(category, subCategory, 0, false)
      } finally {
        setIsLoading(false)
      }
    }

    loadActiveSubCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, likedProductsLoaded, fetchCategoryProducts])

  // Intersection Observer 및 섹션 ref 로직 제거

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category)

    // 첫 번째 하위 카테고리로 설정
    const categories =
      category === 'upper' ? UPPER_CATEGORIES : LOWER_CATEGORIES
    const firstCategory = categories[0]
    const sectionId = `${category}/${firstCategory.key}`

    // activeSection을 즉시 설정
    setActiveSection(sectionId)

    // 단일 섹션 표시: 스크롤 제어 불필요
  }

  const handleSubCategoryClick = (subCategory: string) => {
    const sectionId = `${selectedCategory}/${subCategory}`

    // activeSection을 즉시 설정
    setActiveSection(sectionId)

    // 단일 섹션 표시: 스크롤 제어 불필요
  }

  const loadMoreProducts = (
    category: CategoryType,
    subCategory: string,
    page: number,
  ) => {
    const categoryKey = `${category}/${subCategory}`
    const currentData = categoryProducts[categoryKey]
    // 무한 스크롤: 0-9 페이지 범위에서 순환
    if (currentData && !currentData.loading) {
      // 페이지를 0-9 범위로 정규화 (무한 스크롤)
      const normalizedPage = ((page % 10) + 10) % 10
      fetchCategoryProducts(category, subCategory, normalizedPage, true)
    }
  }

  const handleProductClick = async (productId: string) => {
    try {
      const response = await getProductDetail(productId)
      if (response.success && response.data) {
        const clothesData: ClothesData = {
          productId: response.data.productId,
          productBrand: response.data.productBrand,
          productName: response.data.productName,
          productPrice: response.data.productPrice,
          productUrl: response.data.productUrl,
          styleList: response.data.styleList,
          productImageUrl: response.data.productImageUrl,
          liked: response.data.isLiked,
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

  // 모달에서 찜 상태 변경 시 핫아이템 페이지 상태 업데이트
  const handleModalLikeChange = (productId: string, isLiked: boolean) => {
    // 찜한 상품 목록 업데이트
    setLikedProductIds((prev) => {
      const newSet = new Set(prev)
      if (isLiked) {
        newSet.add(productId)
      } else {
        newSet.delete(productId)
      }
      return newSet
    })

    // 모든 카테고리의 상품 목록에서 하트 상태 업데이트
    setCategoryProducts((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((key) => {
        updated[key] = {
          ...updated[key],
          products: updated[key].products.map((p) =>
            p.productId === productId ? { ...p, liked: isLiked } : p,
          ),
        }
      })
      return updated
    })
  }

  const handleToggleLike = async (productId: string) => {
    // 로그인 상태가 아닐 때는 찜하기 기능 비활성화
    if (!isLoggedIn) {
      setShowLoginToast(true)
      return
    }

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

        // 모든 카테고리의 상품 목록에서 하트 상태 업데이트
        setCategoryProducts((prev) => {
          const updated = { ...prev }
          Object.keys(updated).forEach((key) => {
            updated[key] = {
              ...updated[key],
              products: updated[key].products.map((p) =>
                p.productId === productId ? { ...p, liked: !p.liked } : p,
              ),
            }
          })
          return updated
        })
      }

      // 세션 스토리지에 찜하기 로그 저장 (recommend 폴더와 동일한 패턴)
      const existingLogs: LikeActionLog[] = JSON.parse(
        sessionStorage.getItem('liked_products') || '[]',
      )

      // 해당 상품이 이미 찜 목록에 있는지 확인
      const isAlreadyLiked = existingLogs.some(
        (log) => log.productId === productId,
      )

      const newLog: LikeActionLog = {
        userId: member?.memberId || 0,
        timestamp: new Date().toISOString(),
        actionType: isAlreadyLiked ? 'unlike' : 'like',
        productId: productId,
        searchTerm: null,
      }

      // filter로 새로운 배열 반환하기 때문에 사용
      let updatedLogs: LikeActionLog[]

      if (!isAlreadyLiked) {
        // 찜하기: 로그 추가
        updatedLogs = [...existingLogs, newLog]
      } else {
        // 찜 취소: 해당 상품 로그 제거
        updatedLogs = existingLogs.filter((log) => log.productId !== productId)
      }

      // 로그를 세션 스토리지에 저장
      sessionStorage.setItem('liked_products', JSON.stringify(updatedLogs))

      // 찜한 상품이 5개 이상이면 서버에 저장
      if (updatedLogs.length >= 5) {
        try {
          await sendUserMetrics(updatedLogs)
          // 저장 후 세션 스토리지 비우기 등 추가 로직
          sessionStorage.removeItem('liked_products')
        } catch (error) {
          console.error('서버 저장 중 오류 발생:', error)
        }
      }
    } catch (error) {
      console.error('찜하기/찜 취소 처리 중 오류 발생:', error)
    }
  }

  return (
    <div css={containerStyle}>
      {isLoading ? (
        <>
          <CategoryTabs
            selectedCategory={selectedCategory}
            activeSection={activeSection}
            categories={
              selectedCategory === 'upper' ? UPPER_CATEGORIES : LOWER_CATEGORIES
            }
            onCategoryChange={handleCategoryChange}
            onSubCategoryClick={handleSubCategoryClick}
          />
          <div css={categorySectionStyle}>
            {(() => {
              const [, subKey] = activeSection.split('/')
              const label = (
                selectedCategory === 'upper'
                  ? UPPER_CATEGORIES
                  : LOWER_CATEGORIES
              ).find((c) => c.key === subKey)?.label
              return (
                <div css={sectionStyle}>
                  <h3 css={categoryNameStyle}>{label}</h3>
                  <div css={productGridStyle}>
                    {Array(10)
                      .fill(null)
                      .map((_, i) => (
                        <ProductCardSkeleton key={i} />
                      ))}
                  </div>
                </div>
              )
            })()}
          </div>
        </>
      ) : (
        <>
          {/* 카테고리 탭 */}
          <CategoryTabs
            selectedCategory={selectedCategory}
            activeSection={activeSection}
            categories={
              selectedCategory === 'upper' ? UPPER_CATEGORIES : LOWER_CATEGORIES
            }
            onCategoryChange={handleCategoryChange}
            onSubCategoryClick={handleSubCategoryClick}
          />

          {/* 활성 하위 카테고리 섹션만 표시 */}
          <div css={categorySectionStyle}>
            {(() => {
              const [cat, subKey] = activeSection.split('/') as [
                CategoryType,
                string,
              ]
              const sectionId = `${cat}/${subKey}`
              const categoryData = categoryProducts[sectionId]
              const label = (
                selectedCategory === 'upper'
                  ? UPPER_CATEGORIES
                  : LOWER_CATEGORIES
              ).find((c) => c.key === subKey)?.label

              return (
                <div data-section={sectionId}>
                  <CategorySection
                    categoryLabel={label || ''}
                    categoryData={categoryData}
                    onProductClick={handleProductClick}
                    onToggleLike={handleToggleLike}
                    onPageChange={(page) => loadMoreProducts(cat, subKey, page)}
                    isLoggedIn={isLoggedIn}
                  />
                </div>
              )
            })()}
          </div>
        </>
      )}

      {/* 상품 상세 모달 */}
      {selectedProduct && (
        <ClothesDetailModal
          open={isModalOpen}
          onClose={handleCloseModal}
          data={selectedProduct}
          onLikeChange={handleModalLikeChange}
        />
      )}

      {/* 로그인 필요 토스트 */}
      <NeedLoginToast
        show={showLoginToast}
        onClose={() => setShowLoginToast(false)}
        message="로그인이 필요합니다."
      />

      {/* 맨 위로 가기 버튼 */}
      {showScrollToTop && (
        <button css={scrollToTopButtonStyle} onClick={scrollToTop}>
          <ChevronUp size={20} />
        </button>
      )}
    </div>
  )
}

const containerStyle = css`
  position: relative;
  margin-left: 80px;
  max-width: none;
  padding: 0 40px 48px;
  min-height: 100vh;
  background: #0f1115; /* dark theme background */
  transition: margin-left 0.3s ease;

  nav:hover ~ & {
    margin-left: 200px;
  }
`

const categorySectionStyle = css`
  margin-bottom: 60px;
`

const productGridStyle = css`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 20px 0;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`

const sectionStyle = css`
  margin-bottom: 60px; /* 카테고리 섹션 간 간격 증가 */
  padding: 10px 0; /* 상하 패딩 증가 */
`

const categoryNameStyle = css`
  font-size: 20px;
  font-weight: 600;
  color: #e5e7eb;
  margin: 0px 0 20px 0;
  text-align: center;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 2px;
    background: #e5e7eb;
  }
`

const scrollToTopButtonStyle = css`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 48px;
  height: 48px;
  background: #2563eb;
  border: none;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`
