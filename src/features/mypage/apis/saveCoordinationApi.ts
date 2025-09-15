import apiInstance from '@/common/core/apiInstance'
import { AxiosError } from 'axios'

// 코디 저장 API 요청 타입
export interface SaveCoordinationRequest {
  upperId?: string
  lowerId?: string
}

// 코디 저장 API 응답 타입
export interface SaveCoordinationResponse {
  success: true
  code: 201
  message: string
}

// 코디 저장 API 에러 응답 타입
export interface SaveCoordinationError {
  success: false
  code: number
  message: string
  data: null
}

/**
 * 코디를 저장합니다
 * @param data - 저장할 코디 정보 (상의 ID, 하의 ID)
 * @returns 저장 결과
 */
export const saveCoordination = async (
  data: SaveCoordinationRequest,
): Promise<SaveCoordinationResponse> => {
  try {
    const response = await apiInstance.post<SaveCoordinationResponse>(
      '/my/coordination',
      data,
    )

    return response.data
  } catch (error) {
    console.error('코디 저장 API 에러:', error)

    if (error instanceof AxiosError && error.response) {
      const errorData = error.response.data as SaveCoordinationError
      console.error('서버 에러 응답:', errorData)
      throw new Error(errorData.message || '코디 저장에 실패했습니다')
    }

    if (error instanceof AxiosError && error.request) {
      console.error('네트워크 에러:', error.message)
      throw new Error('네트워크 연결을 확인해주세요')
    }

    const errorMessage =
      error instanceof Error ? error.message : '알 수 없는 오류'
    console.error('일반 에러:', errorMessage)
    throw new Error(`코디 저장 중 오류가 발생했습니다: ${errorMessage}`)
  }
}

/**
 * 코디 저장 전 유효성 검사
 * @param data - 검사할 코디 데이터
 * @returns 유효성 검사 결과
 */
export const validateCoordinationData = (
  data: SaveCoordinationRequest,
): {
  isValid: boolean
  message: string
} => {
  // 상의 또는 하의 중 최소 1개는 있어야 함
  if (!data.upperId && !data.lowerId) {
    return {
      isValid: false,
      message: '상의 또는 하의 중 최소 1개 이상을 선택해주세요',
    }
  }

  return {
    isValid: true,
    message: '',
  }
}
