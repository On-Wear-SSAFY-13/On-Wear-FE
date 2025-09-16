import axios from 'axios'

// 공통 API 에러 타입 정의
export interface ApiError {
  code: number
  message: string
  data: null
  isApiError: boolean
}

// 공통 에러 코드
export const ERROR_CODES = {
  NETWORK_ERROR: -10000,
  SERVER_ERROR: -10500,
  TOKEN_EXPIRED: -10502,
  USER_NOT_FOUND: -10402,
} as const

// 공통 에러 메시지
export const ERROR_MESSAGES = {
  [ERROR_CODES.NETWORK_ERROR]: '네트워크 연결을 확인해주세요.',
  [ERROR_CODES.SERVER_ERROR]:
    '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
  [ERROR_CODES.TOKEN_EXPIRED]:
    '로그인 정보가 만료되었습니다. 다시 로그인해주세요.',
  [ERROR_CODES.USER_NOT_FOUND]: '사용자 정보를 찾을 수 없습니다.',
} as const

// 공통 에러 처리 함수
export const createNetworkError = (): ApiError => ({
  code: ERROR_CODES.NETWORK_ERROR,
  message: ERROR_MESSAGES[ERROR_CODES.NETWORK_ERROR],
  data: null,
  isApiError: false,
})

// 에러 메시지 변환 함수
export const getCommonErrorMessage = (errorCode: number): string => {
  return (
    ERROR_MESSAGES[errorCode as keyof typeof ERROR_MESSAGES] ||
    '알 수 없는 오류가 발생했습니다.'
  )
}

// API 에러 처리 래퍼 함수
export const handleApiError = (error: unknown): never => {
  // API 에러 응답 처리
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data: ApiError } }
    if (axiosError.response?.data) {
      const errorData: ApiError = axiosError.response.data
      throw {
        ...errorData,
        isApiError: true,
      }
    }
  }

  // 네트워크 에러 등 기타 에러
  throw createNetworkError()
}

const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 요청 인터셉터
apiInstance.interceptors.request.use(
  (config) => {
    // Zustand persist에서 토큰 가져오기
    const authStorage = localStorage.getItem('auth-storage')
    if (authStorage) {
      try {
        const authData = JSON.parse(authStorage)
        const token = authData.state?.accessToken
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      } catch (error) {
        console.error('토큰 파싱 오류:', error)
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

// 응답 인터셉터
apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('인증 만료. 로그인 필요')
    }
    return Promise.reject(error)
  },
)

export default apiInstance
