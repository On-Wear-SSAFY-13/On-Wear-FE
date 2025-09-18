import apiInstance from '@/common/core/apiInstance'

// 검색 API 응답 타입 정의
export interface SearchProduct {
  productId: string
  productImageUrl: string
  productBrand: string
  productName: string
  productPrice: number
  productUrl: string
  styleList: string[]
  liked: boolean
}

export interface SearchPageInfo {
  last: boolean
  totalElements: number
  totalPages: number
  first: boolean
  size: number
  number: number
  numberOfElements: number
  empty: boolean
}

export interface SearchResponse {
  success: boolean
  code: number
  message: string
  data: {
    content: SearchProduct[]
  } & SearchPageInfo
}

export interface SearchParams {
  keyword: string
  page?: number
  size?: number
}

// 상품 검색 API
export const searchProducts = async (
  params: SearchParams,
): Promise<SearchResponse> => {
  const { keyword, page = 0, size = 20 } = params

  const response = await apiInstance.get('/products/search', {
    params: {
      keyword,
      page,
      size,
    },
  })

  return response.data
}

// 검색 기록 조회 API
export const getSearchHistory = async (): Promise<{
  success: boolean
  code: number
  message: string
  data: string[]
}> => {
  const response = await apiInstance.get('/search/history')
  return response.data
}

// 검색 기록 삭제 API
export const deleteSearchHistory = async (
  keyword: string,
): Promise<{
  success: boolean
  code: number
  message: string
  data: null
}> => {
  const response = await apiInstance.delete('/search/history', {
    params: { keyword },
  })
  return response.data
}

// 인기 검색어 순위 조회 API
export const getPopularSearchRank = async (): Promise<{
  success: boolean
  code: number
  message: string
  data: string[]
}> => {
  const response = await apiInstance.get('/search/rank')
  return response.data
}
