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

// 코디 목록 에러 메시지 변환 (공통 에러 우선, 특수 에러만 처리)
export const getCoordinationErrorMessage = (errorCode: number): string => {
  // 공통 에러 메시지 먼저 확인
  const commonMessage = getCommonErrorMessage(errorCode)
  if (commonMessage !== '알 수 없는 오류가 발생했습니다.') {
    return commonMessage
  }

  // 코디 목록 특수 에러 처리
  switch (errorCode) {
    default:
      return '내 코디 목록을 불러올 수 없습니다.'
  }
}
