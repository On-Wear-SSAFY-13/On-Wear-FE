/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState } from 'react'
import MannequinDisplay from '@/features/imagesearch/components/MannequinDisplay'
import ProductSections from '@/features/imagesearch/components/ProductSections'
import ClothesDetailModal from '@/common/clothes_detail/pages/ClothesDetailModal'
import type { ClothesData } from '@/common/clothes_detail/types/clothes'

export default function ImageSearchPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ClothesData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement> | any) => {
    // 드래그 앤 드롭으로 URL이 전달된 경우
    if (event.target.value && !event.target.files) {
      setUploadedImage(event.target.value)
      setIsSearching(true)
      // TODO: API 호출하여 유사한 상의/하의 검색
      setTimeout(() => setIsSearching(false), 2000)
      return
    }
    
    // 파일 선택으로 업로드된 경우
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setUploadedImage(result)
        setIsSearching(true)
        // TODO: API 호출하여 유사한 상의/하의 검색
        setTimeout(() => setIsSearching(false), 2000)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleProductClick = async (productId: string) => {
    try {
      // 임시로 더미 데이터 사용 (API 연동 전까지)
      const dummyData: ClothesData = {
        productId: productId,
        productBrand: 'BRAND',
        productName: 'Sample Product',
        productPrice: 89000,
        productUrl: 'https://example.com',
        styleList: ['casual', 'modern'],
        productImageUrl: '/src/common/assets/coditop.webp',
        liked: false,
      }
      setSelectedProduct(dummyData)
      setIsModalOpen(true)
      
      // 실제 API 호출 (나중에 활성화)
      // const response = await getProductDetail(productId)
      // if (response.success && response.data) {
      //   const clothesData: ClothesData = {
      //     productId: response.data.productId,
      //     productBrand: response.data.productBrand,
      //     productName: response.data.productName,
      //     productPrice: response.data.productPrice,
      //     productUrl: response.data.productUrl,
      //     styleList: response.data.styleList,
      //     productImageUrl: response.data.productImageUrl,
      //     liked: response.data.isLiked,
      //   }
      //   setSelectedProduct(clothesData)
      //   setIsModalOpen(true)
      // }
    } catch (err) {
      console.error('Error fetching product detail:', err)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  const handleModalLikeChange = (productId: string, isLiked: boolean) => {
    // 모달에서 찜 상태 변경 시 처리 (필요시 상태 업데이트)
    console.log(`Product ${productId} liked: ${isLiked}`)
  }

  return (
    <div css={containerStyle}>
      <div css={headerStyle}>
        <div css={headerContentStyle}>
          <h1 css={titleStyle}>이미지로 찾는 스타일</h1>
          {isSearching && (
            <div css={loadingStyle}>
              <span>검색 중...</span>
            </div>
          )}
        </div>
      </div>
      
      <div css={contentStyle}>
        <div css={leftPanelStyle}>
          <div css={leftPanelContentStyle}>
            <MannequinDisplay 
              uploadedImage={uploadedImage}
              onImageUpload={handleImageUpload}
            />
          </div>
        </div>
        
        <div css={rightPanelStyle}>
          <div css={rightPanelContentStyle}>
            <ProductSections onProductClick={handleProductClick} />
          </div>
        </div>
      </div>

      {/* 상품 상세 모달 */}
      {selectedProduct && (
        <ClothesDetailModal
          open={isModalOpen}
          onClose={handleCloseModal}
          data={selectedProduct}
          onLikeChange={handleModalLikeChange}
        />
      )}
    </div>
  )
}

const containerStyle = css`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
`

const headerStyle = css`
  padding: 24px 0;
  margin-bottom: 32px;
`

const headerContentStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 16px;
`

const titleStyle = css`
  font-size: 30px;
  font-weight: 800;
  color: #333;
  margin: 0;
  text-align: center;
`

const contentStyle = css`
  display: flex;
  gap: 24px;
  height: calc(100vh - 200px);
  max-height: 800px;
`

const leftPanelStyle = css`
  flex: 0 0 300px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const leftPanelContentStyle = css`
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`

const rightPanelStyle = css`
  flex: 1;
  height: 100%;
  min-width: 0;
`

const rightPanelContentStyle = css`
  height: 100%;
  background: white;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`


const loadingStyle = css`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-size: 14px;

  &::before {
    content: '';
    width: 16px;
    height: 16px;
    border: 2px solid #ddd;
    border-top: 2px solid #333;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`
