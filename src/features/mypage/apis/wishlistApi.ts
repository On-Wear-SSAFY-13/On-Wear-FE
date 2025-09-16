import apiInstance, {
  handleApiError,
  getCommonErrorMessage,
} from '@/common/core/apiInstance'
import { type WishlistApiResponse } from '@/features/mypage/types'

/**
 * 찜목록 조회 API
 * GET /my/likes
 * Authorization: Bearer {JWT_ACCESS_TOKEN}
 */
export const getWishlist = async (): Promise<WishlistApiResponse> => {
  try {
    const response = await apiInstance.get<WishlistApiResponse>('/my/likes')
    return response.data
  } catch (error: unknown) {
    return handleApiError(error)
  }
}

// 찜목록 에러 메시지 변환 (공통 에러 우선, 특수 에러만 처리)
export const getWishlistErrorMessage = (errorCode: number): string => {
  // 공통 에러 메시지 먼저 확인
  const commonMessage = getCommonErrorMessage(errorCode)
  if (commonMessage !== '알 수 없는 오류가 발생했습니다.') {
    return commonMessage
  }

  // 찜목록 특수 에러 처리
  switch (errorCode) {
    default:
      return '찜목록을 불러올 수 없습니다.'
  }
}
