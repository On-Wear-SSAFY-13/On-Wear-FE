// 찜목록 관련 API export
export * from './wishlistApi'

// 기존 recommend API에서 찜하기/해제 기능 재사용
export { addToWishlist } from '@/features/recommend/apis/RecommendApis'
