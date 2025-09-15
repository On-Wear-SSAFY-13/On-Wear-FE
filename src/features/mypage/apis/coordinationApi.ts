import apiInstance from '@/common/core/apiInstance'
import {
  type CoordinationApiResponse,
  type CoordinationApiError,
} from '@/features/mypage/types'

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
    // API 에러 응답 처리
    if (error && typeof error === 'object' && 'response' in error) {
      const axiosError = error as { response?: { data: CoordinationApiError } }
      if (axiosError.response?.data) {
        const errorData: CoordinationApiError = axiosError.response.data
        throw {
          ...errorData,
          isApiError: true,
        }
      }
    }

    // 네트워크 에러 등 기타 에러
    throw {
      code: -10000,
      message: '네트워크 연결을 확인해주세요.',
      data: null,
      isApiError: false,
    }
  }
}

// 에러 메시지를 사용자 친화적으로 변환
export const getCoordinationErrorMessage = (errorCode: number): string => {
  switch (errorCode) {
    case -10502:
      return '로그인 정보가 만료되었습니다. 다시 로그인해주세요.'
    case -10402:
      return '사용자 정보를 찾을 수 없습니다.'
    case -10500:
      return '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
    default:
      return '내 코디 목록을 불러올 수 없습니다.'
  }
}
