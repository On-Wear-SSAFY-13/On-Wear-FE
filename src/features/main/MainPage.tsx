/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import MainMenu from '@/features/main/components/MainMenu'
import Categories from '@/features/main/components/Categories'
import CategoryDetail from './components/CategoryDetail'
import sampleClothesImage from '@/common/assets/의류_예시이미지_1.webp'
import type { ClothesData } from '@/features/clothes_detail/types/clothes'

// API 연결 전 임시 데이터
const tempClothesData: ClothesData[] = [
  {
    id: '1',
    brand: '햄햄부기햄',
    name: "진모's 후디",
    price: 69000,
    imageUrl: sampleClothesImage,
    tags: ['스트릿', '오버사이즈/루즈핏', '캐주얼'],
    productUrl: 'https://musinsa',
  },
]

export default function MainPage() {
  return (
    <main css={[pageStyle]}>
      <section>
        <MainMenu />
      </section>

      <div>
        <Categories />
      </div>

      <section>
        <CategoryDetail clothes={tempClothesData} />
      </section>
    </main>
  )
}
const pageStyle = css`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 0 48px;
`
// const containerStyle = css`
//   overflow:auto;
//   scroll-snap-type: y mandatory;
// `

// const scrollAreaStyle = css`
//   scroll-snap-align: start;
// `
