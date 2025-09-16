import React, { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import defaultMannequinImage from '@/common/assets/default_mannequin2.png'
import {
  ModelViewer,
  ActionButtons,
  TabButtons,
  CategoryTabs,
  HybridScrollGrid,
  UploadModal,
} from '@/features/mypage/components'
import { useWishlistStore } from '@/features/mypage/stores/wishlistStore'
import { useCoordinationStore } from '@/features/mypage/stores/coordinationStore'
import { type TabType, type CategoryType } from '@/features/mypage/types'
import {
  saveCoordination,
  validateCoordinationData,
} from '@/features/mypage/apis/saveCoordinationApi'
import {
  updateMannequin,
  getMannequins,
  getMannequinErrorMessage,
  getMannequinListErrorMessage,
  type Mannequin,
} from '@/features/mypage/apis/mannequinApi'
import { useAuthStore } from '@/common/auth/stores/authStore'

const MyPage = () => {
  // Auth store 연동
  const { isLoggedIn, member } = useAuthStore()

  // Wishlist store 연동
  const {
    wishlistItems: apiWishlistItems,
    isLoading: wishlistLoading,
    error: wishlistError,
    activeCategory: storeActiveCategory,
    fetchWishlist,
    setCategory,
    clearError: clearWishlistError,
  } = useWishlistStore()

  // Coordination store 연동
  const {
    coordinationItems: apiCoordinationItems,
    isLoading: coordinationLoading,
    error: coordinationError,
    fetchCoordination,
    clearError: clearCoordinationError,
  } = useCoordinationStore()

  const [activeTab, setActiveTab] = useState<TabType>('wishlist')
  const [activeCategory, setActiveCategory] = useState<CategoryType>('전체')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [mannequinImage, setMannequinImage] = useState<string>(
    defaultMannequinImage,
  )
  const [isDragOver, setIsDragOver] = useState(false)

  // 코디 선택 관련 상태
  const [isSelectionMode, setIsSelectionMode] = useState(false)
  const [selectedItems, setSelectedItems] = useState<{
    upperId?: string
    lowerId?: string
  }>({})
  const [isSaving, setIsSaving] = useState(false)

  // 마네킹 업로드 관련 상태
  const [isUploading, setIsUploading] = useState(false)

  // 마네킹 목록 및 현재 선택된 마네킹 (고정 4개)
  const [mannequins, setMannequins] = useState<Mannequin[]>([])
  const [selectedMannequinIndex, setSelectedMannequinIndex] = useState(0)

  // 마네킹 이미지 표시용 배열 (4개 고정)
  const getMannequinImages = () => {
    const images = []
    for (let i = 0; i < 4; i++) {
      if (
        mannequins[i] &&
        mannequins[i].mannequinImageUrl !== 'default_mannequin_image'
      ) {
        images.push(mannequins[i].mannequinImageUrl)
      } else {
        images.push(defaultMannequinImage)
      }
    }
    return images
  }

  // 마네킹 목록 가져오기 함수 (실제 API 스펙에 맞게 수정)
  const fetchMannequins = async () => {
    if (!isLoggedIn) return

    try {
      const result = await getMannequins()

      if (result.success) {
        console.log('마네킹 목록 조회 성공:', result.data)
        setMannequins(result.data) // 직접 배열로 설정

        // 첫 번째 마네킹을 기본 선택 및 이미지 설정
        if (result.data.length > 0) {
          setSelectedMannequinIndex(0)
          // 현재 선택된 마네킹의 이미지로 설정 (기본 이미지가 아닌 경우)
          if (result.data[0].mannequinImageUrl !== 'default_mannequin_image') {
            setMannequinImage(result.data[0].mannequinImageUrl)
          }
          console.log('첫 번째 마네킹 선택:', result.data[0])
        }
      }
    } catch (error) {
      console.error('마네킹 목록 조회 실패:', error)

      // API 에러 처리
      if (error && typeof error === 'object' && 'code' in error) {
        const errorCode = (error as { code: number }).code
        const errorMessage = getMannequinListErrorMessage(errorCode)
        console.error('마네킹 조회 에러:', errorMessage)
      }
    }
  }

  // 로그인된 경우에만 데이터 가져오기
  useEffect(() => {
    if (isLoggedIn) {
      fetchWishlist()
      fetchCoordination()
      fetchMannequins()
    }
  }, [isLoggedIn, fetchWishlist, fetchCoordination])

  // 스토어의 activeCategory와 로컬 상태 동기화
  useEffect(() => {
    setActiveCategory(storeActiveCategory)
  }, [storeActiveCategory])

  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab)

    // 탭 변경 시 선택 모드 종료
    if (isSelectionMode) {
      setIsSelectionMode(false)
      setSelectedItems({})
    }

    if (tab === 'wishlist') {
      // 찜목록 탭 클릭 시 API 호출하여 최신 데이터 가져오기
      fetchWishlist()
      // 에러가 있다면 클리어
      if (wishlistError) {
        clearWishlistError()
      }
    } else if (tab === 'mycodi') {
      // 내코디 탭 클릭 시 API 호출하여 최신 데이터 가져오기
      fetchCoordination()
      // 에러가 있다면 클리어
      if (coordinationError) {
        clearCoordinationError()
      }
    }

    setActiveCategory('전체') // 탭 변경 시 카테고리 초기화
    setCategory('전체') // 스토어 상태도 초기화
  }

  const handleCategoryClick = (category: CategoryType) => {
    setActiveCategory(category)
    setCategory(category) // 스토어 상태도 업데이트
  }

  const handleUploadClick = () => {
    setShowUploadModal(true)
  }

  const handleUploadModalClose = () => {
    setShowUploadModal(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      processUploadedFile(file)
    }
  }

  // 이미지 압축 함수
  const compressImage = (
    file: File,
    maxWidth = 800,
    quality = 0.8,
  ): Promise<File> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!
      const img = new Image()

      img.onload = () => {
        // 비율 유지하면서 크기 조정
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height)
        canvas.width = img.width * ratio
        canvas.height = img.height * ratio

        // 이미지 그리기
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        // 압축된 파일로 변환
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now(),
              })
              resolve(compressedFile)
            } else {
              resolve(file)
            }
          },
          'image/jpeg',
          quality,
        )
      }

      img.src = URL.createObjectURL(file)
    })
  }

  const processUploadedFile = async (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드할 수 있습니다.')
      return
    }

    if (!isLoggedIn || !member) {
      alert('로그인이 필요합니다.')
      return
    }

    if (isUploading) return

    try {
      setIsUploading(true)

      // 파일 크기 체크 (5MB 이상이면 압축)
      let processedFile = file
      if (file.size > 5 * 1024 * 1024) {
        console.log('파일 크기가 5MB 이상이므로 압축합니다.')
        processedFile = await compressImage(file)
        console.log(`압축 완료: ${file.size} -> ${processedFile.size} bytes`)
      }

      // 최종 크기 체크 (10MB 제한)
      if (processedFile.size > 10 * 1024 * 1024) {
        alert('파일 크기가 너무 큽니다. 10MB 이하의 이미지를 업로드해주세요.')
        return
      }

      // 현재 선택된 마네킹 ID 확인
      if (mannequins.length === 0) {
        alert('마네킹 목록을 불러오는 중입니다. 잠시 후 다시 시도해주세요.')
        return
      }

      const selectedMannequin = mannequins[selectedMannequinIndex]
      const mannequinId = selectedMannequin.mannequinId
      console.log(
        '선택된 마네킹 ID:',
        mannequinId,
        '인덱스:',
        selectedMannequinIndex,
      )

      // API 호출로 마네킹 이미지 변경
      const result = await updateMannequin(mannequinId, processedFile)

      if (result.success) {
        // 성공 시 업로드된 이미지 URL로 마네킹 이미지 업데이트
        setMannequinImage(result.data.mannequinImageUrl)

        // 마네킹 목록 데이터도 업데이트
        const updatedMannequins = [...mannequins]
        updatedMannequins[selectedMannequinIndex] = {
          ...updatedMannequins[selectedMannequinIndex],
          mannequinImageUrl: result.data.mannequinImageUrl,
        }
        setMannequins(updatedMannequins)

        alert('마네킹 이미지가 성공적으로 변경되었습니다!')
        setShowUploadModal(false)
        console.log('마네킹 업데이트 완료:', result.data)
      }
    } catch (error: unknown) {
      console.error('마네킹 이미지 변경 실패:', error)

      // API 에러 처리
      if (error && typeof error === 'object' && 'code' in error) {
        const errorCode = (error as { code: number }).code
        let errorMessage = getMannequinErrorMessage(errorCode)

        // 특별히 네트워크 에러인 경우 추가 정보 제공
        if (errorCode === -10000) {
          errorMessage +=
            '\n\n가능한 원인:\n• 네트워크 연결 문제\n• 서버 접속 불가\n• 파일 크기 제한 초과 (서버 한도: 보통 1-5MB)'
        }

        alert(errorMessage)
      } else {
        alert(
          '마네킹 이미지 변경에 실패했습니다.\n\n가능한 원인:\n• CORS 정책 문제 (서버 설정 필요)\n• 파일 크기가 서버 한도 초과\n• 네트워크 연결 문제',
        )
      }
    } finally {
      setIsUploading(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      processUploadedFile(files[0])
    }
  }

  // 코디 선택 모드 진입
  const handleSelectClick = () => {
    // 찜목록 탭이 아니면 찜목록으로 전환
    if (activeTab !== 'wishlist') {
      setActiveTab('wishlist')
    }
    setIsSelectionMode(true)
    setSelectedItems({}) // 선택 초기화
  }

  // 아이템 선택 처리 (상의/하의 각각 1개씩만 선택 가능)
  const handleItemSelect = (itemId: string, itemType: string) => {
    setSelectedItems((prev) => {
      if (itemType === 'top') {
        // 상의 선택: 이미 선택된 상의라면 해제, 아니면 선택
        return {
          ...prev,
          upperId: prev.upperId === itemId ? undefined : itemId,
        }
      } else if (itemType === 'bottom') {
        // 하의 선택: 이미 선택된 하의라면 해제, 아니면 선택
        return {
          ...prev,
          lowerId: prev.lowerId === itemId ? undefined : itemId,
        }
      }
      return prev
    })
  }

  // 코디 저장 처리
  const handleSaveClick = async () => {
    if (isSaving) return

    // 유효성 검사
    const validation = validateCoordinationData(selectedItems)
    if (!validation.isValid) {
      alert(validation.message)
      return
    }

    try {
      setIsSaving(true)

      // API 호출
      const result = await saveCoordination(selectedItems)

      if (result.success) {
        alert(result.message || '코디가 저장되었습니다!')

        // 저장 후 처리
        setIsSelectionMode(false) // 선택 모드 종료
        setSelectedItems({}) // 선택 초기화
        setActiveTab('mycodi') // 내코디 탭으로 전환

        // 내코디 목록 새로고침
        fetchCoordination()
      }
    } catch (error) {
      console.error('코디 저장 실패:', error)
      const errorMessage =
        error instanceof Error ? error.message : '코디 저장에 실패했습니다'
      alert(errorMessage)
    } finally {
      setIsSaving(false)
    }
  }

  // 저장 가능 여부 확인
  const canSave =
    Boolean(selectedItems.upperId || selectedItems.lowerId) && !isSaving

  // 마네킹 선택 핸들러들
  const handleLeftArrow = () => {
    const newIndex =
      selectedMannequinIndex === 0 ? 3 : selectedMannequinIndex - 1
    setSelectedMannequinIndex(newIndex)
    updateMannequinImage(newIndex)
  }

  const handleRightArrow = () => {
    const newIndex =
      selectedMannequinIndex === 3 ? 0 : selectedMannequinIndex + 1
    setSelectedMannequinIndex(newIndex)
    updateMannequinImage(newIndex)
  }

  const handleThumbnailClick = (index: number) => {
    setSelectedMannequinIndex(index)
    updateMannequinImage(index)
  }

  // 마네킹 이미지 업데이트 함수
  const updateMannequinImage = (index: number) => {
    if (
      mannequins[index] &&
      mannequins[index].mannequinImageUrl !== 'default_mannequin_image'
    ) {
      setMannequinImage(mannequins[index].mannequinImageUrl)
    } else {
      setMannequinImage(defaultMannequinImage)
    }
    console.log('마네킹 선택 변경:', index, mannequins[index])
  }

  return (
    <MyPageContainer>
      <MainContent>
        <ModelSection>
          <ModelViewer
            mannequinImage={mannequinImage}
            currentAvatarIndex={selectedMannequinIndex}
            avatarImages={getMannequinImages()}
            onLeftArrow={handleLeftArrow}
            onRightArrow={handleRightArrow}
            onThumbnailClick={handleThumbnailClick}
          />
          <ActionButtons
            onUploadClick={handleUploadClick}
            onSaveClick={handleSaveClick}
            onSelectClick={handleSelectClick}
            isSelectionMode={isSelectionMode}
            canSave={canSave}
            isUploading={isUploading}
          />
        </ModelSection>

        <SidePanel>
          <TabsContainer>
            <TabButtons activeTab={activeTab} onTabClick={handleTabClick} />

            <CategoryTabs
              activeCategory={activeCategory}
              onCategoryClick={handleCategoryClick}
            />
          </TabsContainer>

          <GridContainer>
            <HybridScrollGrid
              items={
                activeTab === 'wishlist'
                  ? apiWishlistItems
                  : apiCoordinationItems
              }
              activeTab={activeTab}
              activeCategory={activeCategory}
              isLoading={
                activeTab === 'wishlist' ? wishlistLoading : coordinationLoading
              }
              error={
                activeTab === 'wishlist' ? wishlistError : coordinationError
              }
              onRetry={
                activeTab === 'wishlist' ? fetchWishlist : fetchCoordination
              }
              isSelectionMode={isSelectionMode}
              selectedItems={selectedItems}
              onItemSelect={handleItemSelect}
            />
          </GridContainer>
        </SidePanel>
      </MainContent>

      <UploadModal
        showUploadModal={showUploadModal}
        isDragOver={isDragOver}
        onClose={handleUploadModalClose}
        onFileUpload={handleFileUpload}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      />
    </MyPageContainer>
  )
}

const MyPageContainer = styled.div`
  width: 100%; /* 전체 너비 사용 */
  height: calc(100vh - 76px); /* 헤더 높이를 뺀 전체 뷰포트 높이 */
  margin: 0;
  background-color: #ffffff;
  border: none; /* 테두리 완전 제거 */
  border-radius: 0; /* 모서리 둥글기 제거 */
  overflow: hidden;
  position: relative;

  @media (max-width: 1200px) {
    width: 100%;
    height: calc(100vh - 76px);
  }

  @media (max-width: 768px) {
    width: 100%;
    height: calc(100vh - 76px);
  }
`

const MainContent = styled.div`
  display: flex;
  width: 100%;
  height: 100%; /* 부모 컨테이너의 높이를 그대로 사용 */

  @media (max-width: 768px) {
    flex-direction: column;
    height: 100%;
  }
`

const ModelSection = styled.div`
  width: 48%;
  display: flex;
  flex-direction: column;
  padding: 12px 20px;
  gap: 12px;
  position: relative;

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px 16px;
    align-items: center;
  }
`

const SidePanel = styled.div`
  width: 52%;
  display: flex;
  flex-direction: column;
  padding: 12px 20px 100px 20px; /* 하단에 PageInfo를 위한 공간 추가 */
  background-color: #ffffff;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 12px;
    bottom: 100px; /* PageInfo 공간 제외 */
    width: 1px;
    background-color: #d0d0d0;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px 16px 90px 16px; /* 모바일에서도 하단 공간 확보 */

    &::before {
      left: 20px;
      right: 20px;
      top: 0;
      bottom: auto;
      height: 1px;
      width: auto;
    }
  }
`

const TabsContainer = styled.div`
  flex-shrink: 0; /* 탭 영역이 줄어들지 않도록 고정 */
  z-index: 10; /* 상품 영역보다 위에 표시 */
  background-color: #ffffff;
  padding-bottom: 6px; /* 그리드와의 간격 */
`

const GridContainer = styled.div`
  flex: 1; /* 남은 공간을 모두 차지 */
  position: relative;
  overflow: visible; /* PageInfo 표시를 위해 visible로 변경 */
  min-height: 0; /* flexbox에서 필요한 설정 */
  padding: 0; /* 패딩 제거 */
  padding-bottom: 100px; /* PageInfo를 위한 하단 공간 확보 */
  background-color: transparent; /* 배경색 제거 */
  margin-top: 12px; /* 더 넉넉한 상단 간격 */

  @media (max-width: 768px) {
    padding: 0;
    padding-bottom: 90px; /* 모바일에서 약간 줄임 */
    margin-top: 10px; /* 모바일에서도 간격 증가 */
  }
`

export default MyPage
