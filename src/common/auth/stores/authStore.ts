import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { logoutApi } from '@/common/auth/apis/auth'

// ========================================
// 타입 정의
// ========================================
export interface Member {
  memberId: number
  memberEmail: string
  memberName: string
}

export interface AuthState {
  isLoggedIn: boolean
  accessToken: string | null
  member: Member | null
  grantType: string | null
}

export interface AuthActions {
  login: (accessToken: string, grantType: string, member: Member) => void
  logout: () => Promise<void>
  setAuthFromRedirect: (url: string) => boolean
}

// ========================================
// 초기 상태
// ========================================
const initialState: AuthState = {
  isLoggedIn: false,
  accessToken: null,
  member: null,
  grantType: null,
}

// ========================================
// Zustand 스토어
// ========================================
export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // 로그인
      login: (accessToken: string, grantType: string, member: Member) => {
        set({
          isLoggedIn: true,
          accessToken,
          grantType,
          member,
        })
      },

      // 로그아웃
      logout: async () => {
        const { accessToken } = get()

        // 백엔드 로그아웃 API 호출 (토큰이 있는 경우)
        if (accessToken) {
          try {
            await logoutApi(accessToken)
          } catch (error) {
            console.error('백엔드 로그아웃 API 호출 실패:', error)
            // 백엔드 호출 실패해도 클라이언트 상태는 정리
          }
        }

        // 클라이언트 상태 정리
        set(initialState)
        // localStorage에서도 제거
        localStorage.removeItem('auth-storage')
      },

      // 리다이렉트 URL에서 인증 정보 파싱
      setAuthFromRedirect: (url: string) => {
        try {
          // 백엔드에서 redirect://j13e202.p.ssafy.io.com?grantType=Bearer&accessToken=... 형태로 리다이렉트
          // 또는 일반 URL 형태로 리다이렉트
          let urlObj: URL

          if (url.startsWith('redirect://')) {
            // redirect:// 프로토콜을 http://로 변환하여 URL 객체 생성
            const httpUrl = url.replace('redirect://', 'http://')
            urlObj = new URL(httpUrl)
          } else {
            urlObj = new URL(url)
          }

          const params = new URLSearchParams(urlObj.search)

          const grantType = params.get('grantType')
          const accessToken = params.get('accessToken')
          const memberId = params.get('memberId')
          const memberEmail = params.get('memberEmail')
          const memberName = params.get('memberName')

          if (grantType && accessToken) {
            // memberId, memberEmail, memberName이 없는 경우 기본값 사용
            const member: Member = {
              memberId: memberId ? parseInt(memberId, 10) : 0,
              memberEmail: memberEmail || 'user@example.com',
              memberName: memberName || 'User',
            }

            get().login(accessToken, grantType, member)
            return true
          }
          return false
        } catch (error) {
          console.error('리다이렉트 URL 파싱 오류:', error)
          return false
        }
      },
    }),
    {
      name: 'auth-storage', // localStorage 키
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        accessToken: state.accessToken,
        member: state.member,
        grantType: state.grantType,
      }),
    },
  ),
)
