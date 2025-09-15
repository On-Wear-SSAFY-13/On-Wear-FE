import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  getCoordination,
  getCoordinationErrorMessage,
} from '@/features/mypage/apis/coordinationApi'
import {
  type CoordinationItem,
  type CodiClothingItem,
  type CategoryType,
} from '@/features/mypage/types'

// API 에러 타입 정의
interface ApiError {
  code: number
  message: string
  data: null
  isApiError: boolean
}

interface CoordinationState {
  // 데이터 상태
  coordinationItems: CodiClothingItem[]
  rawCoordinationData: CoordinationItem[]
  isLoading: boolean
  error: string | null

  // 필터 상태
  activeCategory: CategoryType

  // 액션
  fetchCoordination: () => Promise<void>
  setCategory: (category: CategoryType) => void
  clearError: () => void
  resetCoordination: () => void
}

// API 데이터를 컴포넌트에서 사용할 형태로 변환
const transformCoordinationData = (
  items: CoordinationItem[],
): CodiClothingItem[] => {
  const result: CodiClothingItem[] = []

  items.forEach((item) => {
    const hasUpper = item.upperId && item.upperImageUrl
    const hasLower = item.lowerId && item.lowerImageUrl

    if (hasUpper && hasLower) {
      // 전체 코디 - 상/하의 모두 있는 경우
      const fullCodiItem: CodiClothingItem = {
        id: `${item.coordinationId}-full`,
        image: item.upperImageUrl || '',
        type: 'full',
        upperImage: item.upperImageUrl || '',
        lowerImage: item.lowerImageUrl || '',
        coordinationId: item.coordinationId,
        isFullCoordination: true,
      }
      result.push(fullCodiItem)
    } else if (hasUpper) {
      // 상의만 있는 경우
      const upperItem: CodiClothingItem = {
        id: `${item.coordinationId}-upper`,
        image: item.upperImageUrl || '',
        type: 'top',
        upperImage: item.upperImageUrl || '',
        coordinationId: item.coordinationId,
        isFullCoordination: false,
      }
      result.push(upperItem)
    } else if (hasLower) {
      // 하의만 있는 경우
      const lowerItem: CodiClothingItem = {
        id: `${item.coordinationId}-lower`,
        image: item.lowerImageUrl || '',
        type: 'bottom',
        lowerImage: item.lowerImageUrl || '',
        coordinationId: item.coordinationId,
        isFullCoordination: false,
      }
      result.push(lowerItem)
    }
  })

  return result
}

export const useCoordinationStore = create<CoordinationState>()(
  persist(
    (set) => ({
      // 초기 상태
      coordinationItems: [],
      rawCoordinationData: [],
      isLoading: false,
      error: null,
      activeCategory: '전체',

      // 내 코디 목록 조회
      fetchCoordination: async () => {
        set({ isLoading: true, error: null })

        try {
          const response = await getCoordination()

          if (response.success) {
            const coordinations = response.data || []
            const transformedItems = transformCoordinationData(coordinations)

            set({
              rawCoordinationData: coordinations,
              coordinationItems: transformedItems,
              isLoading: false,
              error: null,
            })
          } else {
            throw {
              code: response.code,
              message: response.message,
              isApiError: true,
            }
          }
        } catch (error: unknown) {
          let errorMessage = '내 코디 목록을 불러올 수 없습니다.'

          if (error && typeof error === 'object' && 'isApiError' in error) {
            const apiError = error as ApiError
            if (apiError.isApiError) {
              errorMessage = getCoordinationErrorMessage(apiError.code)

              if (apiError.code === -10502) {
                // 토큰 만료 시 처리 로직
              }
            }
          }

          set({
            error: errorMessage,
            isLoading: false,
            coordinationItems: [],
            rawCoordinationData: [],
          })
        }
      },

      // 카테고리 설정
      setCategory: (category: CategoryType) => {
        set({ activeCategory: category })
      },

      // 에러 초기화
      clearError: () => {
        set({ error: null })
      },

      // 내 코디 목록 초기화
      resetCoordination: () => {
        set({
          coordinationItems: [],
          rawCoordinationData: [],
          error: null,
          isLoading: false,
          activeCategory: '전체',
        })
      },
    }),
    {
      name: 'coordination-storage',
      partialize: (state) => ({
        activeCategory: state.activeCategory,
      }),
    },
  ),
)
