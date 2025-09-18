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
  pageable: {
    pageNumber: number
    pageSize: number
    sort: {
      empty: boolean
      sorted: boolean
      unsorted: boolean
    }
    offset: number
    paged: boolean
    unpaged: boolean
  }
  last: boolean
  totalElements: number
  totalPages: number
  first: boolean
  size: number
  number: number
  sort: {
    empty: boolean
    sorted: boolean
    unsorted: boolean
  }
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
