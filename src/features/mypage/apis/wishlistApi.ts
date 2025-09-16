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

// 에러 메시지를 사용자 친화적으로 변환
export const getErrorMessage = (errorCode: number): string => {
  switch (errorCode) {
    case -10502:
      return '로그인 정보가 만료되었습니다. 다시 로그인해주세요.'
    case -10402:
      return '사용자 정보를 찾을 수 없습니다.'
    default:
      return '찜목록을 불러올 수 없습니다.'
  }
}
