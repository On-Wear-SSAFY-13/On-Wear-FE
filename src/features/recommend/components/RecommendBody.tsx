/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '@/common/components/ProductCard'
import {
  addToWishlist,
  getRecommendedProducts,
  getWishlist,
  sendUserMetrics,
} from '@/features/recommend/apis/RecommendApis'
import { useAuthStore } from '@/common/auth'

type Product = {
  productId: string
  productName: string
  productBrand: string
  productPrice: number
  productImageUrl: string
  productUrl: string
  styleList: Array<string>
  liked: boolean
}

type LikedProduct = {
  productId: string
  productUrl: string
  productCategory: string
}

type LikeActionLog = {
  userId: number
  timestamp: string
  actionType: 'like' | 'unlike'
  productId: string | null
  searchTerm: string | null
}

export default function RecommendBody() {
  const { member } = useAuthStore()
  const [page, setPage] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [wishlist, setWishlist] = useState<LikedProduct[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // const [totalPages, setTotalPages] = useState(0)/
  const navigate = useNavigate()
  const pageSize = 10
  const member_id = member ? member.memberId : 0

  // 인기 상품 불러오기
  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await getRecommendedProducts(page, pageSize, member_id)
      const recommendedProducts = response.data.result.recommended_products

      const likedIds = new Set(wishlist.map((item) => item.productId))
      const productsWithLikes = recommendedProducts.map((product: Product) => ({
        ...product,
        liked: likedIds.has(product.productId),
      }))

      setProducts(productsWithLikes)
      // setTotalPages(data.recommendedClothes.totalPages)
    } catch (err) {
      setError('추천 상품을 불러오지 못했어요.')
      console.error('Error fetching recommended products:', err)
    } finally {
      setLoading(false)
    }
  }, [page])

  // 찜 목록 조회
  const fetchWishlist = useCallback(async () => {
    try {
      const response = await getWishlist()
      const wishlistProducts = response.data.data
      setWishlist(wishlistProducts)
    } catch (err) {
      setError('찜 목록을 불러오지 못했어요.')
      console.error('Error fetching wishlist products:', err)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    fetchWishlist()
  }, [fetchWishlist])

  // 찜하기, 찜한 상품 정보(id) 세션 저장
  const onToggleLike = async (id: string) => {
    const response = await addToWishlist(id)
    if (response.status === 200) {
      // 하트 업데이트
      setProducts((prev) =>
        prev.map((p) => (p.productId === id ? { ...p, liked: !p.liked } : p)),
      )
    }

    const existingLogs: LikeActionLog[] = JSON.parse(
      sessionStorage.getItem('liked_products') || '[]',
    )

    // 해당 상품이 이미 찜 목록에 있는지 확인
    const isAlreadyLiked = existingLogs.some((log) => log.productId === id)

    const newLog: LikeActionLog = {
      userId: member?.memberId || 0,
      timestamp: new Date().toISOString(),
      actionType: 'like',
      productId: id,
      searchTerm: null,
    }

    // filter로 새로운 배열 반환하기 때문에 사용
    let updatedLogs: LikeActionLog[]

    if (!isAlreadyLiked) {
      updatedLogs = [...existingLogs, newLog]
    } else {
      updatedLogs = existingLogs.filter((log) => log.productId !== id)
    }

    // 로그를 세션 스토리지에 저장
    sessionStorage.setItem('liked_products', JSON.stringify(updatedLogs))

    // 찜한 상품이 5개 이상이면 서버에 저장
    if (updatedLogs.length >= 5) {
      try {
        await sendUserMetrics(updatedLogs)
        console.log('찜 목록이 5개가 되어 서버로 전송되었습니다.')
        // 저장 후 세션 스토리지 비우기 등 추가 로직
        sessionStorage.removeItem('liked_products')
      } catch (error) {
        console.error('서버 저장 중 오류 발생:', error)
      }
    }
  }

  // 페이지네이션 계산 (API의 totalPages가 없으면 로컬로 계산)
  const computedTotalPages = Math.max(
    Math.ceil(products.length / pageSize) || 1,
    1,
  )
  const startIndex = page * pageSize
  const endIndex = startIndex + pageSize
  const displayedProducts = products.slice(startIndex, endIndex)

  // 상품 상세로 이동
  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div css={containerStyle}>
      {loading && <div>로딩 중…</div>}
      {error && (
        <div
          css={css`
            color: #e03131;
          `}
        >
          {error}
        </div>
      )}

      <ul css={gridStyle}>
        {displayedProducts.map((p) => (
          <ProductCard
            key={p.productId}
            product={p}
            onClick={handleProductClick}
            onToggleLike={onToggleLike}
          />
        ))}
      </ul>
      <div css={paginationContainerStyle}>
        {Array.from({ length: computedTotalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            css={pageButtonStyle(page === i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: column;
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
`

const gridStyle = css`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, 200px);
  gap: 16px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
`

const paginationContainerStyle = css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 32px;
`

const pageButtonStyle = (active: boolean, disabled = false) => css`
  border: 1px solid ${active ? '#333' : '#ddd'};
  background: ${active ? '#333' : '#fff'};
  color: ${active ? '#fff' : '#555'};
  border-radius: 8px;
  padding: 6px 10px;
  min-width: 36px;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  opacity: ${disabled ? 0.6 : 1};
  font-size: 14px;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: ${active ? '#000' : '#f0f0f0'};
    border-color: ${active ? '#000' : '#ccc'};
  }
`
