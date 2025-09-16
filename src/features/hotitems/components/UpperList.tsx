/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import ProductCard from '@/common/components/ProductCard'
import type { PopularProduct } from '@/features/hotitems/apis/hotItemsApi'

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

interface UpperListProps {
  selectedSubCategory: string
  products: PopularProduct[]
  loading: boolean
  error: string | null
  onSubCategoryChange: (subCategory: string) => void
  onProductClick: (productId: string) => void
  onToggleLike: (productId: string) => void
}

export default function UpperList({
  selectedSubCategory,
  products,
  loading,
  error,
  onSubCategoryChange,
  onProductClick,
  onToggleLike,
}: UpperListProps) {
  return (
    <div css={containerStyle}>
      {/* 하위 카테고리 버튼들 */}
      <div css={subCategoryContainerStyle}>
        {UPPER_CATEGORIES.map((category) => (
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
