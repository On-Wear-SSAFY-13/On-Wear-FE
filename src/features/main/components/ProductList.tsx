/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import ProductCard from '@/common/components/ProductCard'
import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPopularProducts } from '@/features/main/apis/mainApi'
import { addToWishlist } from '@/features/main/apis/mainApi'
import { useAuthStore } from '@/common/auth'
import { sendUserMetrics } from '@/features/main/apis/mainApi'

type PopularProduct = {
  productId: string
  productImageUrl: string
  productBrand: string
  productName: string
  productPrice: number
  liked: boolean
}

type LikeActionLog = {
  userId: number
  timestamp: string
  actionType: 'like' | 'unlike'
  itemId: string | null
  searchTerm: string | null
}

export default function ProductList({ category }: { category: string }) {
  const [products, setProducts] = useState<PopularProduct[]>([])
  const { member, isLoggedIn } = useAuthStore()
  console.log(member)
  console.log(isLoggedIn)
  // 인기 상품 불러오기
  const fetchProducts = useCallback(async () => {
    try {
      const response = await getPopularProducts(category, 0, 10)
      const productsInfo = response.data.data.popularClothes.content
      setProducts(productsInfo)
    } catch (err) {
      console.error('Error fetching popular products:', err)
    }
  }, [category, setProducts])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const navigate = useNavigate()
  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`)
  }

  const transformedProducts = products.map((product) => ({
    id: String(product.productId),
    name: product.productName,
    brand: product.productBrand,
    price: product.productPrice,
    imageUrl: product.productImageUrl,
    liked: product.liked,
  }))

  // 찜하기 및 취소하기, 세션 스토리지에 상품 id 저장하기
  const onToggleLike = (id: string) => async () => {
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
    const isAlreadyLiked = existingLogs.some((log) => log.itemId === id)

    const newLog: LikeActionLog = {
      userId: member?.memberId || 0,
      timestamp: new Date().toISOString(),
      actionType: 'like',
      itemId: id,
      searchTerm: null,
    }

    // filter로 새로운 배열 반환하기 때문에 사용
    let updatedLogs: LikeActionLog[]

    if (!isAlreadyLiked) {
      updatedLogs = [...existingLogs, newLog]
    } else {
      updatedLogs = existingLogs.filter((log) => log.itemId !== id)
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

  return (
    <ul css={gridStyle}>
      {transformedProducts.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onClick={handleProductClick}
          onToggleLike={onToggleLike(p.id)}
        />
      ))}
    </ul>
  )
}

const gridStyle = css`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
`
