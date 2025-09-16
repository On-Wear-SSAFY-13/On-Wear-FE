import apiInstance, {
  handleApiError,
  getCommonErrorMessage,
} from '@/common/core/apiInstance'
import { type CoordinationApiResponse } from '@/features/mypage/types'

/**
 * 내 코디 목록 조회 API
 * GET /my/coordination
 * Authorization: Bearer {JWT_ACCESS_TOKEN}
 */
export const getCoordination = async (): Promise<CoordinationApiResponse> => {
  try {
    const response =
      await apiInstance.get<CoordinationApiResponse>('/my/coordination')
    return response.data
  } catch (error: unknown) {
    return handleApiError(error)
  }
}

// 에러 메시지를 사용자 친화적으로 변환
export const getCoordinationErrorMessage = (errorCode: number): string => {
  switch (errorCode) {
    case -10502:
      return '로그인 정보가 만료되었습니다. 다시 로그인해주세요.'
    case -10402:
      return '사용자 정보를 찾을 수 없습니다.'
    default:
      return '내 코디 목록을 불러올 수 없습니다.'
  }
}
