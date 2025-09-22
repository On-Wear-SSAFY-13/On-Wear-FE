/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState } from 'react'
import ProductCard from '@/common/components/ProductCard'

type ProductSectionsProps = {
  onProductClick: (productId: string) => void
}

// 임시 데이터 (나중에 API로 교체) - 실제 Hot 페이지 데이터 구조 적용
const initialTopsData = [
  {
    productId: '4302685',
    productName: 'SORANO Basic Logo HOODIE [6Color]',
    productBrand: '소라노',
    productPrice: 119000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/upper/Hoodie/4302685.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: '4345043', 
    productName: 'T-Logo Hoodie Heather Grey',
    productBrand: '디스이즈네버댓',
    productPrice: 95000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/upper/Hoodie/4345043.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: '3039177',
    productName: 'PLUR LOGO HOODIE BLACK(CV2BFUM402A)',
    productBrand: '카비시', 
    productPrice: 79000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/upper/Hoodie/3039177.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: '2759813',
    productName: 'SP 팀 로고 후드-멜란지 그레이',
    productBrand: '세인트페인',
    productPrice: 85000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/upper/Hoodie/2759813.jpg',
    productUrl: '',
    styleList: null,
    liked: true
  },
  {
    productId: '4281004',
    productName: '빅 트위치 로고 후드 티셔츠 네이비',
    productBrand: '리',
    productPrice: 89000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/upper/Hoodie/4281004.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  }
]

const initialBottomsData = [
  {
    productId: 'denim001',
    productName: 'Classic Blue Denim Jeans',
    productBrand: '리바이스',
    productPrice: 129000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/lower/Denim/denim001.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: 'denim002',
    productName: 'Skinny Fit Black Jeans',
    productBrand: '유니클로',
    productPrice: 59000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/lower/Denim/denim002.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: 'denim003',
    productName: 'Wide Leg Vintage Jeans',
    productBrand: '무지',
    productPrice: 89000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/lower/Denim/denim003.jpg',
    productUrl: '',
    styleList: null,
    liked: true
  },
  {
    productId: 'denim004',
    productName: 'High Waist Mom Jeans',
    productBrand: '에이치앤엠',
    productPrice: 79000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/lower/Denim/denim004.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  },
  {
    productId: 'denim005',
    productName: 'Distressed Light Blue Jeans',
    productBrand: '갭',
    productPrice: 99000,
    productImageUrl: 'https://myssafy.s3.us-east-1.amazonaws.com/lower/Denim/denim005.jpg',
    productUrl: '',
    styleList: null,
    liked: false
  }
]

export default function ProductSections({ onProductClick }: ProductSectionsProps) {
  const [tops, setTops] = useState(initialTopsData)
  const [bottoms, setBottoms] = useState(initialBottomsData)

  return (
    <div css={containerStyle}>
      <div css={sectionContainerStyle}>
        <div css={sectionHeaderStyle}>
          <h2 css={sectionTitleStyle}>상의</h2>
        </div>
        <div css={sectionBodyStyle}>
          <div css={productsGridStyle}>
            {tops.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onClick={onProductClick}
                onToggleLike={(id) =>
                  setTops((prev) =>
                    prev.map((p) => (p.productId === id ? { ...p, liked: !p.liked } : p))
                  )
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div css={sectionContainerStyle}>
        <div css={sectionHeaderStyle}>
          <h2 css={sectionTitleStyle}>하의</h2>
        </div>
        <div css={sectionBodyStyle}>
          <div css={productsGridStyle}>
            {bottoms.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onClick={onProductClick}
                onToggleLike={(id) =>
                  setBottoms((prev) =>
                    prev.map((p) => (p.productId === id ? { ...p, liked: !p.liked } : p))
                  )
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: row;
  gap: 24px;
  height: 100%;
//   overflow: hidden;
`

const sectionContainerStyle = css`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  height: 100%;
  max-width: 50%;
  background: #fff;
  border-right: 1px solid #e9ecef;

  &:last-of-type {
    border-right: none;
  }
`

const sectionTitleStyle = css`
  font-size: 18px;
  font-weight: 700;
  color: #212529;
  margin: 0;
  letter-spacing: -0.3px;
`

const sectionHeaderStyle = css`
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 16px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
`

const sectionBodyStyle = css`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
  height: 100%;
`

const productsGridStyle = css`
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  flex: 1;
  min-height: 400px;
  max-width: 100%;
  overflow-y: auto;
`
