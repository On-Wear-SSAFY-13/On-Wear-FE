import React, { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import defaultMannequinImage from '@/common/assets/default_mannequin2.png'
import defaultMannequinImage1 from '@/common/assets/default_mannequin.png'
import defaultMannequinImage3 from '@/common/assets/default_mannequin3.png'
import defaultMannequinImage4 from '@/common/assets/default_mannequin4.png'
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

const MyPage: React.FC = () => {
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
  const [currentAvatarIndex, setCurrentAvatarIndex] = useState(0)

  // 아바타 이미지 배열
  const avatarImages = [
    defaultMannequinImage,
    defaultMannequinImage1,
    defaultMannequinImage3,
    defaultMannequinImage4,
  ]

  // 컴포넌트 마운트 시 데이터 가져오기
  useEffect(() => {
    fetchWishlist()
    fetchCoordination()
  }, [fetchWishlist, fetchCoordination])

  // 스토어의 activeCategory와 로컬 상태 동기화
  useEffect(() => {
    setActiveCategory(storeActiveCategory)
  }, [storeActiveCategory])

  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab)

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

  const processUploadedFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        setMannequinImage(imageUrl)
        console.log('업로드된 파일:', file)
      }
      reader.readAsDataURL(file)
      setShowUploadModal(false)
    } else {
      alert('이미지 파일만 업로드할 수 있습니다.')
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

  const handleSaveClick = () => {
    // 내코디 목록 탭으로 자동 전환
    setActiveTab('mycodi')

    alert('코디가 저장되었습니다!')
  }

  // 모델 뷰어 핸들러들
  const handleLeftArrow = () => {
    const newIndex =
      currentAvatarIndex === 0
        ? avatarImages.length - 1
        : currentAvatarIndex - 1
    setCurrentAvatarIndex(newIndex)
    setMannequinImage(avatarImages[newIndex])
  }

  const handleRightArrow = () => {
    const newIndex =
      currentAvatarIndex === avatarImages.length - 1
        ? 0
        : currentAvatarIndex + 1
    setCurrentAvatarIndex(newIndex)
    setMannequinImage(avatarImages[newIndex])
  }

  const handleThumbnailClick = (index: number) => {
    setCurrentAvatarIndex(index)
    setMannequinImage(avatarImages[index])
  }

  return (
    <MyPageContainer>
      <MainContent>
        <ModelSection>
          <ModelViewer
            mannequinImage={mannequinImage}
            currentAvatarIndex={currentAvatarIndex}
            avatarImages={avatarImages}
            onLeftArrow={handleLeftArrow}
            onRightArrow={handleRightArrow}
            onThumbnailClick={handleThumbnailClick}
          />
          <ActionButtons
            onUploadClick={handleUploadClick}
            onSaveClick={handleSaveClick}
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
