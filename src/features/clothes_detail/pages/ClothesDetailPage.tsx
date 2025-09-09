import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ClothesImage from '@/features/clothes_detail/components/ClothesImage'
import ClothesInfo from '@/features/clothes_detail/components/ClothesInfo'
import '@/features/clothes_detail/styles/ClothesDetailPage.css'

/** 상세 페이지에서 사용할 상품 데이터 타입 */
type ClothesDetailData = {
  id: string
  brand: string
  name: string
  price: number
  productUrl: string
  tags?: string[]
  imageUrl: string
}

// TODO: API 연결 시 교체
async function fetchClothesById(clothesId: string): Promise<ClothesDetailData> {
  return {
    id: clothesId,
    brand: '햄햄부기햄',
    name: '진모’s 후디',
    price: 69000,
    productUrl: 'https://musinsa',
    tags: ['스트릿', '오버사이즈/루즈핏', '캐주얼', '그래픽'],
    imageUrl: '/src/common/assets/의류_예시이미지_1.webp',
  }
}

export default function ClothesDetailPage() {
  const { clothesId } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState<ClothesDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const res = await fetchClothesById(clothesId || '')
      setData(res)
      setLoading(false)
    })()
  }, [clothesId])

  const toggleLike = () => setLiked((prev) => !prev)
  const goTryOn = () => navigate('/fittingroom', { state: { clothesId } })

  if (loading) return <div>Loading...</div>
  if (!data) return <div>데이터 없음</div>

  return (
    <div className="cdp container">
      {/* 좌측: 이미지 */}
      <section className="cdp-left">
        <ClothesImage src={data.imageUrl} alt={data.name} />
      </section>

      {/* 우측: 정보 */}
      <section className="cdp-right">
        <ClothesInfo
          brand={data.brand}
          name={data.name}
          price={data.price}
          productUrl={data.productUrl}
          tags={data.tags}
          liked={liked}
          onToggleLike={toggleLike}
          onTryOn={goTryOn}
        />
      </section>
    </div>
  )
}
