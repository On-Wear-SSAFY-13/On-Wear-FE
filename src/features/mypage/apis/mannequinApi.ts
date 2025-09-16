import apiInstance, { handleApiError } from '@/common/core/apiInstance'

// 마네킹 정보 타입 (실제 API 스펙에 맞게 수정)
export interface Mannequin {
  mannequinId: number
  mannequinImageUrl: string
}

// 마네킹 목록 조회 응답 타입 (실제 API 스펙에 맞게 수정)
export interface GetMannequinsResponse {
  success: true
  code: 200
  message: string
  data: Mannequin[] // 직접 배열로 반환
}

// 마네킹 이미지 변경 요청 타입
export interface UpdateMannequinRequest {
  mannequinId: number
  newMannequin: File
}

// 마네킹 이미지 변경 응답 타입
export interface UpdateMannequinResponse {
  success: true
  code: 200
  message: string
  data: {
    mannequinId: number
    mannequinImageUrl: string
  }
}

// 마네킹 API 에러 응답 타입
export interface MannequinApiError {
  success: false
  code: number
  message: string
  data: null
}

/**
 * 마네킹 목록 조회 API
 * GET /my/mannequins
 * Authorization: Bearer {JWT_ACCESS_TOKEN}
 */
export const getMannequins = async (): Promise<GetMannequinsResponse> => {
  try {
    const response =
      await apiInstance.get<GetMannequinsResponse>('/my/mannequins')
    return response.data
  } catch (error: unknown) {
    return handleApiError(error)
  }
}

/**
 * 마네킹 이미지 변경 API
 * POST /my/mannequins (PUT에서 POST로 변경 시도)
 * Authorization: Bearer {JWT_ACCESS_TOKEN}
 */
export const updateMannequin = async (
  mannequinId: number,
  imageFile: File,
): Promise<UpdateMannequinResponse> => {
  try {
    const formData = new FormData()
    formData.append('mannequinId', mannequinId.toString())
    formData.append('newMannequin', imageFile)

    console.log('마네킹 업데이트 요청:', {
      mannequinId,
      fileName: imageFile.name,
      fileSize: imageFile.size,
      fileType: imageFile.type,
    })

    const response = await apiInstance.post<UpdateMannequinResponse>(
      '/my/mannequins',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    return response.data
  } catch (error: unknown) {
    console.error('POST /my/mannequins 실패, 대안 엔드포인트 시도 중...')
    return updateMannequinAlternative(mannequinId, imageFile)
  }
}

/**
 * 마네킹 이미지 변경 API - 대안 엔드포인트
 * POST /my/mannequins/update 또는 PATCH 시도
 */
export const updateMannequinAlternative = async (
  mannequinId: number,
  imageFile: File,
): Promise<UpdateMannequinResponse> => {
  try {
    const formData = new FormData()
    formData.append('mannequinId', mannequinId.toString())
    formData.append('newMannequin', imageFile)

    console.log('대안 엔드포인트 시도: POST /my/mannequins/update')

    // 대안 1: /my/mannequins/update 엔드포인트 시도
    const response = await apiInstance.post<UpdateMannequinResponse>(
      '/my/mannequins/update',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    return response.data
  } catch (error: unknown) {
    console.error('대안 엔드포인트도 실패')
    return handleApiError(error)
  }
}

// 마네킹 조회 에러 메시지 변환
export const getMannequinListErrorMessage = (errorCode: number): string => {
  switch (errorCode) {
    case -10502:
      return '토큰 정보를 읽어올 수 없습니다. 다시 로그인해주세요.'
    case -10402:
      return '존재하지 않는 사용자입니다.'
    default:
      return '마네킹 목록을 불러올 수 없습니다.'
  }
}

// 마네킹 이미지 변경 에러 메시지 변환
export const getMannequinErrorMessage = (errorCode: number): string => {
  switch (errorCode) {
    case -10300:
      return '존재하지 않는 마네킹입니다.'
    case -10301:
      return '본인 마네킹이 아닙니다.'
    case -10502:
      return '로그인 정보가 만료되었습니다. 다시 로그인해주세요.'
    case -10402:
      return '사용자 정보를 찾을 수 없습니다.'
    default:
      return '마네킹 이미지 변경에 실패했습니다.'
  }
}
