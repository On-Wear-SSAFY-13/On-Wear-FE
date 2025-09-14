// 찜목록 API 응답 타입 정의
export interface WishlistItem {
  productId: string
  productImageUrl: string
  productCategory: string
}

export interface WishlistApiResponse {
  success: boolean
  code: number
  message: string
  data: WishlistItem[]
}

// API 에러 응답 타입
export interface WishlistApiError {
  code: number
  message: string
  data: null
}

// 컴포넌트에서 사용할 클로딩 아이템 타입 (기존 HybridScrollGrid 호환)
export interface ClothingItem {
  id: string
  image: string
  type: string
}

// 카테고리 타입
export type CategoryType = '전체' | '상의' | '하의'

// 탭 타입
export type TabType = 'wishlist' | 'mycodi'
