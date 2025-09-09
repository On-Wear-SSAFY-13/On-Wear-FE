/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState, useCallback, useEffect } from 'react'

type Product = {
  id: number
  name: string
  brand: string
  price: number
  imageUrl: string
  liked: boolean
}

export default function RecommendClothes() {
  const [page, setPage] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pageSize = 10 // 5 x 2

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // 실제 API 예시 (Spring Pageable)
      // GET /api/recommendations?page=${page}&size=${pageSize}
      // const { data } = await axios.get<PageResponse<Product>>('/api/recommendations', {
      //   params: { page, size: pageSize },
      // })
      // setProducts(data.content)
      // setTotalPages(data.totalPages)

      // 데모용 Mock (연동 전 제거)
      const startId = page * pageSize
      const mock: Product[] = Array.from({ length: pageSize }, (_, i) => {
        const id = startId + i + 1
        return {
          id,
          name: `상품 ${id}`,
          brand: `브랜드 ${((id - 1) % 5) + 1}`,
          price: 39000 + ((id * 137) % 20000),
          imageUrl: `https://picsum.photos/seed/reco-${id}/360/480`,
          liked: false,
        }
      })
      setProducts(mock)
      setTotalPages(7)
    } catch {
      setError('상품을 불러오지 못했어요.')
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handlePageChange = (newPage: number) => {
    if (newPage < 0 || newPage >= totalPages) return
    setPage(newPage)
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
        {products.map((p) => (
          <li key={p.id} css={cardStyle}>
            <div css={thumbnailStyle}>
              <img
                src={p.imageUrl}
                alt={p.name}
                css={css`
                  position: absolute;
                  inset: 0;
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                `}
              />
              <button css={likeBtnStyle}>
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
      </ul>
      <div>
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
        >
          이전
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            aria-current={page === i}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page + 1 >= totalPages}
        >
          다음
        </button>
      </div>
    </div>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px 0;
`

const gridStyle = css`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(120px, 1fr));
  gap: 12px;
`

const cardStyle = css`
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
`

const thumbnailStyle = css`
  position: relative;
  aspect-ratio: 3 / 4;
  background: #f8f9fa;
`

const likeBtnStyle = css`
  position: absolute;
  top: 3px;
  right: 3px;
  border: 0;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
`

const likeIconStyle = (liked: boolean) => css`
  font-size: 12px;
  color: ${liked ? '#fa5252' : '#868e96'};
`

const cardBodyStyle = css`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 6px 6px;
`

const brandStyle = css`
  font-size: 9px;
  color: #868e96;
`

const nameStyle = css`
  font-size: 11px;
  font-weight: 700;
  color: #212529;
`

const priceStyle = css`
  margin-top: 2px;
  font-size: 11px;
  color: #212529;
`
