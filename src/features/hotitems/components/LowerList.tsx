/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import ProductCard from '@/common/components/ProductCard'
import type { PopularProduct } from '@/features/hotitems/apis/hotItemsApi'

const LOWER_CATEGORIES = [
  { key: 'cotton', label: '면' },
  { key: 'denim', label: '데님' },
  { key: 'leggings', label: '레깅스' },
  { key: 'short', label: '반바지' },
  { key: 'suit', label: '정장' },
  { key: 'training', label: '트레이닝' },
]

interface LowerListProps {
  selectedSubCategory: string
  products: PopularProduct[]
  loading: boolean
  error: string | null
  onSubCategoryChange: (subCategory: string) => void
  onProductClick: (productId: string) => void
  onToggleLike: (productId: string) => void
}

export default function LowerList({
  selectedSubCategory,
  products,
  loading,
  error,
  onSubCategoryChange,
  onProductClick,
  onToggleLike,
}: LowerListProps) {
  return (
    <div css={containerStyle}>
      {/* 하위 카테고리 버튼들 */}
      <div css={subCategoryContainerStyle}>
        {LOWER_CATEGORIES.map((category) => (
          <button
            key={category.key}
            css={[
              subCategoryButtonStyle,
              selectedSubCategory === category.key &&
                activeSubCategoryButtonStyle,
            ]}
            onClick={() => onSubCategoryChange(category.key)}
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
              onClick={onProductClick}
              onToggleLike={onToggleLike}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const containerStyle = css`
  padding: 20px 0;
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
