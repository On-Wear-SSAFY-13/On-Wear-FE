/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useCallback, useEffect } from 'react'
import {
  getRecommendedProducts,
  // addToWishlist,
} from '@/features/recommend/apis/RecommendApis'

// type Product = {
//   id: number
//   name: string
//   brand: string
//   price: number
//   imageUrl: string
//   liked: boolean
// }

export default function RecommendClothes() {
  const [page, setPage] = useState(0)
  // const [products, setProducts] = useState<Product[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pageSize = 10

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // 추천 상품 불러오는 api
      const response = await getRecommendedProducts(page, pageSize)
      // setProducts(response.data.products)
      setTotalPages(response.data.totalPages)
    } catch {
      setError('상품을 불러오지 못했어요.')
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  // 찜 하기, 세션에 상품 정보 저장하기
  // const toggleLike = async (product: Product) => {
  //   try {
  //     const response = await addToWishlist(product.id)

  //     if (response.status === 200) {
  //       setProducts((prev) =>
  //         prev.map((p) =>
  //           p.id === product.id ? { ...p, liked: !p.liked } : p,
  //         ),
  //       )

  //       // sessionStorage에 찜한 상품 목록 동기화
  //       // likedProducts 배열안에 계속 저장, liked_products는 하나의 키
  //       const likedProducts =
  //         JSON.parse(sessionStorage.getItem('liked_products')) || []

  //       const isAlreadyLiked = likedProducts.some(
  //         (item) => item.id === product.id,
  //       )

  //       if (!isAlreadyLiked) {
  //         // 찜 목록에 없는 경우: 추가
  //         likedProducts.push({ ...product, liked: true })
  //         sessionStorage.setItem(
  //           'liked_products',
  //           JSON.stringify(likedProducts),
  //         )
  //       } else {
  //         // 찜 목록에 있는 경우: 제거
  //         const updatedLikedProducts = likedProducts.filter(
  //           (item) => item.id !== product.id,
  //         )
  //         sessionStorage.setItem(
  //           'liked_products',
  //           JSON.stringify(updatedLikedProducts),
  //         )
  //       }
  //     }
  //   } catch (error) {
  //     console.error('찜하기/찜 취소 처리 중 오류 발생:', error)
  //   }
  // }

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

      {/* <ul css={gridStyle}>
        {products.map((p) => (
          <li key={p.id} css={cardStyle}>
            <div css={thumbnailStyle}>
              <img src={p.imageUrl} alt={p.name} css={imageStyle} />
              <button onClick={() => toggleLike(p)} css={likeBtnStyle}>
                <span css={likeIconStyle(p.liked)}>{p.liked ? '❤' : '♡'}</span>
              </button>
            </div>

            <div css={cardBodyStyle}>
              <div css={brandStyle}>{p.brand}</div>
              <div css={nameStyle}>{p.name}</div>
              <div css={priceStyle}>{p.price.toLocaleString()}원</div>
            </div>
          </li>
        ))}
      </ul> */}
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          css={pageButtonStyle(page === i)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px 0;
`

// const gridStyle = css`
//   list-style: none;
//   margin: 0;
//   padding: 0;
//   display: grid;
//   grid-template-columns: repeat(5, minmax(120px, 1fr));
//   gap: 12px;
// `

// const cardStyle = css`
//   background: #fff;
//   border-radius: 8px;
//   overflow: hidden;
//   box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
//   display: flex;
//   flex-direction: column;
// `

// const thumbnailStyle = css`
//   position: relative;
//   aspect-ratio: 3 / 4;
//   background: #f8f9fa;
// `

// const imageStyle = css`
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
// `

// const likeBtnStyle = css`
//   position: absolute;
//   top: 3px;
//   right: 3px;
//   border: 0;
//   background: rgba(255, 255, 255, 0.9);
//   border-radius: 50%;
//   width: 22px;
//   height: 22px;
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
// `

// const likeIconStyle = (liked: boolean) => css`
//   font-size: 12px;
//   color: ${liked ? '#fa5252' : '#868e96'};
// `

// const cardBodyStyle = css`
//   display: flex;
//   flex-direction: column;
//   gap: 2px;
//   padding: 4px 6px 6px;
// `

// const brandStyle = css`
//   font-size: 9px;
//   color: #868e96;
// `

// const nameStyle = css`
//   font-size: 11px;
//   font-weight: 700;
//   color: #212529;
// `

// const priceStyle = css`
//   margin-top: 2px;
//   font-size: 11px;
//   color: #212529;
// `

// const paginationContainerStyle = css`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
// `

const pageButtonStyle = (active: boolean, disabled = false) => css`
  border: 1px solid ${active ? '#212529' : '#dee2e6'};
  background: ${active ? '#212529' : '#fff'};
  color: ${active ? '#fff' : '#212529'};
  border-radius: 8px;
  padding: 6px 10px;
  min-width: 36px;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  opacity: ${disabled ? 0.6 : 1};
`
