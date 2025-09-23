import styled from '@emotion/styled'
import { type ReactNode } from 'react'

interface CategoryTabsProps {
  activeCategory: 'Total' | 'Upper' | 'Lower'
  onCategoryClick: (category: 'Total' | 'Upper' | 'Lower') => void
  activeTab: 'wishlist' | 'mycodi'
  isSelectionMode: boolean
  onSelectClick: () => void
  onSaveClick: () => void
  onCancelClick: () => void
  canSave: boolean
  // 코디 삭제 관련 props
  isDeleteMode?: boolean
  onDeleteClick?: () => void
  onDeleteSaveClick?: () => void
  onDeleteCancelClick?: () => void
  canDelete?: boolean
}

const CategoryTabs = ({
  activeCategory,
  onCategoryClick,
  activeTab,
  isSelectionMode,
  onSelectClick,
  onSaveClick,
  onCancelClick,
  canSave,
  isDeleteMode = false,
  onDeleteClick,
  onDeleteSaveClick,
  onDeleteCancelClick,
  canDelete = false,
}: CategoryTabsProps) => {
  return (
    <CategoryTabContainer>
      <CategoryTabButtons>
        <CategoryTab
          $active={activeCategory === 'Total'}
          onClick={() => onCategoryClick('Total')}
        >
          Total
        </CategoryTab>
        <CategoryTab
          $active={activeCategory === 'Upper'}
          onClick={() => onCategoryClick('Upper')}
        >
          Upper
        </CategoryTab>
        <CategoryTab
          $active={activeCategory === 'Lower'}
          onClick={() => onCategoryClick('Lower')}
        >
          Lower
        </CategoryTab>
      </CategoryTabButtons>
      <CoordinationButton>
        {activeTab === 'wishlist' ? (
          // 찜목록 탭: 코디 선택 버튼만 표시
          isSelectionMode ? (
            <ButtonGroup>
              <CoordinationActionButton
                onClick={onSaveClick}
                disabled={!canSave}
                colorIndex={1}
                width="80px"
              >
                코디 저장
              </CoordinationActionButton>
              <CoordinationActionButton
                onClick={onCancelClick}
                disabled={false}
                colorIndex={1}
                width="60px"
              >
                취소
              </CoordinationActionButton>
            </ButtonGroup>
          ) : (
            <CoordinationActionButton
              onClick={onSelectClick}
              disabled={false}
              colorIndex={1}
              width="100px"
            >
              코디 선택
            </CoordinationActionButton>
          )
        ) : // 내 코디 탭: 코디 삭제 버튼 표시
        isDeleteMode ? (
          <ButtonGroup>
            <CoordinationActionButton
              onClick={onDeleteSaveClick}
              disabled={!canDelete}
              colorIndex={2}
              width="80px"
            >
              삭제
            </CoordinationActionButton>
            <CoordinationActionButton
              onClick={onDeleteCancelClick}
              disabled={false}
              colorIndex={1}
              width="60px"
            >
              취소
            </CoordinationActionButton>
          </ButtonGroup>
        ) : (
          <CoordinationActionButton
            onClick={onDeleteClick}
            disabled={false}
            colorIndex={2}
            width="100px"
          >
            코디 삭제
          </CoordinationActionButton>
        )}
      </CoordinationButton>
    </CategoryTabContainer>
  )
}

const CategoryTabContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
  padding: 6px 0;
  background: transparent;

  /* 큰 화면 (height ≥ 1200px) - 4K, 큰 모니터 */
  @media (min-height: 1200px) {
    margin-bottom: 16px;
    padding: 8px 0;
    gap: 16px;
  }

  /* 중간 화면 (height: 900px-1199px) - QHD, 큰 노트북 */
  @media (min-height: 900px) and (max-height: 1199px) {
    margin-bottom: 12px;
    padding: 6px 0;
    gap: 14px;
  }

  /* 표준 화면 (height: 768px-899px) - FHD, 표준 노트북 */
  @media (min-height: 768px) and (max-height: 899px) {
    margin-bottom: 8px; /* FHD에서 더 컴팩트하게 */
    padding: 4px 0;
    gap: 12px;
  }

  /* 작은 화면 (height < 768px) - HD, 작은 노트북, 태블릿 */
  @media (max-height: 767px) {
    margin-bottom: 6px;
    padding: 4px 0;
    gap: 10px;
  }

  /* 모바일 너비 추가 고려 */
  @media (max-width: 480px) {
    margin-bottom: 8px;
    padding: 4px 0;
    gap: 8px;
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
  }
`

const CategoryTabButtons = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;

  /* 큰 화면 (width ≥ 1200px) - 4K, 큰 모니터 */
  @media (min-width: 1200px) {
    gap: 14px;
  }

  /* 중간 화면 (width: 1024px-1199px) - QHD, 큰 노트북 */
  @media (min-width: 1024px) and (max-width: 1199px) {
    gap: 12px;
  }

  /* 표준 화면 (width: 768px-1023px) - FHD, 표준 노트북 */
  @media (min-width: 768px) and (max-width: 1023px) {
    gap: 8px;
  }

  /* 작은 화면 (width: 480px-767px) - 태블릿 */
  @media (min-width: 480px) and (max-width: 767px) {
    gap: 6px;
  }

  /* 모바일 (width < 480px) */
  @media (max-width: 479px) {
    gap: 4px;
    flex-wrap: wrap;
    justify-content: center;
  }
`

const CategoryTab = styled.button<{ $active?: boolean }>`
  padding: 8px 20px;
  border: none;
  background: ${(props) => (props.$active ? '#404650' : '#2C3038')};
  color: ${(props) => (props.$active ? '#FFFFFF' : '#B0B8C1')};
  font-family: 'NanumSquare', sans-serif;
  font-weight: ${(props) => (props.$active ? 700 : 500)};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${(props) => (props.$active ? '#404650' : '#404650')};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  border-radius: 0;
  white-space: nowrap;
  min-width: 0;
  flex-shrink: 1;

  &:hover {
    background: ${(props) => (props.$active ? '#5A6169' : '#404650')};
    color: ${(props) => (props.$active ? '#FFFFFF' : '#FFFFFF')};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
  }

  &:active {
    transform: translateY(1px);
  }

  /* 큰 화면 (width ≥ 1200px) - 4K, 큰 모니터 */
  @media (min-width: 1200px) {
    padding: 10px 24px;
    font-size: 16px;
    letter-spacing: 0.5px;
  }

  /* 중간 화면 (width: 1024px-1199px) - QHD, 큰 노트북 */
  @media (min-width: 1024px) and (max-width: 1199px) {
    padding: 6px 16px;
    font-size: 12px;
    letter-spacing: 0.2px;
  }

  /* 표준 화면 (width: 768px-1023px) - FHD, 표준 노트북 */
  @media (min-width: 768px) and (max-width: 1023px) {
    padding: 8px 20px;
    font-size: 14px;
    letter-spacing: 0.2px;
  }

  /* 작은 화면 (width: 480px-767px) - 태블릿 */
  @media (min-width: 480px) and (max-width: 767px) {
    padding: 7px 18px;
    font-size: 13px;
    letter-spacing: 0.1px;
  }

  /* 모바일 (width < 480px) */
  @media (max-width: 479px) {
    padding: 6px 16px;
    font-size: 12px;
    letter-spacing: 0;
    min-width: 60px;
  }

  /* 매우 작은 모바일 (width < 360px) */
  @media (max-width: 359px) {
    padding: 5px 12px;
    font-size: 11px;
    min-width: 50px;
  }
`

const CoordinationButton = styled.div`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: flex-end;

  /* 모바일에서는 전체 너비 사용 */
  @media (max-width: 480px) {
    position: static;
    transform: none;
    width: 100%;
    justify-content: center;
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  /* 태블릿에서 간격 줄임 */
  @media (max-width: 767px) {
    gap: 4px;
  }

  /* 모바일에서는 더 촘촘한 배치 */
  @media (max-width: 480px) {
    gap: 2px;
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
  }

  /* 매우 작은 모바일에서는 세로 배치 */
  @media (max-width: 360px) {
    flex-direction: column;
    gap: 1px;
    width: 100%;
  }
`

// CoordinationActionButton interfaces and component
interface CoordinationActionButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  colorIndex?: number
  width?: string
  className?: string
  title?: string
}

const CoordinationActionButton = ({
  children,
  onClick,
  disabled = false,
  colorIndex = 0,
  width = '140px',
  className,
  title,
}: CoordinationActionButtonProps) => {
  return (
    <StyledCoordinationActionButton
      onClick={onClick}
      disabled={disabled}
      colorIndex={colorIndex}
      width={width}
      className={className}
      title={title}
    >
      {children}
    </StyledCoordinationActionButton>
  )
}

interface StyledCoordinationActionButtonProps {
  colorIndex: number
  width: string
}

const StyledCoordinationActionButton = styled.button<StyledCoordinationActionButtonProps>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 20px;
  margin: 8px 0;
  color: #ffffff;
  text-decoration: none;
  text-transform: uppercase;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 1.5px;
  overflow: hidden;
  background: ${(props) => getCleanButtonColor(props.colorIndex)};
  border: none;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  width: ${(props) => props.width};
  height: 40px;
  font-size: 10px;
  font-family: 'NanumSquare', 'Raleway', sans-serif;
  font-weight: 600;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  pointer-events: ${(props) => (props.disabled ? 'none' : 'auto')};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
  z-index: 1;
  border-radius: 0;
  min-width: 0;
  flex-shrink: 1;

  &:hover:not(:disabled) {
    background: ${(props) => getCleanButtonHoverColor(props.colorIndex)};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
    transition: all 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.3);
  }

  &:focus:not(:focus-visible) {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  /* Respect user's motion preferences */
  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover:not(:disabled) {
      transform: none;
      filter: none;
    }

    &:active:not(:disabled) {
      transform: none;
    }
  }

  /* 큰 화면 (width ≥ 1200px) - 4K, 큰 모니터 */
  @media (min-width: 1200px) {
    padding: 18px 24px;
    height: 48px;
    font-size: 12px;
    letter-spacing: 1.8px;
    margin: 10px 0;
  }

  /* 중간 화면 (width: 1024px-1199px) - QHD, 큰 노트북 */
  @media (min-width: 1024px) and (max-width: 1199px) {
    padding: 12px 16px;
    height: 32px;
    font-size: 8px;
    letter-spacing: 1px;
    margin: 6px 0;
  }

  /* 표준 화면 (width: 768px-1023px) - FHD, 표준 노트북 */
  @media (min-width: 768px) and (max-width: 1023px) {
    padding: 15px 20px;
    height: 40px;
    font-size: 10px;
    letter-spacing: 1.5px;
    margin: 8px 0;
  }

  /* 작은 화면 (width: 480px-767px) - 태블릿 */
  @media (min-width: 480px) and (max-width: 767px) {
    padding: 13px 18px;
    height: 36px;
    font-size: 10px;
    letter-spacing: 1.2px;
    margin: 6px 0;
  }

  /* 모바일 (width < 480px) */
  @media (max-width: 479px) {
    padding: 6px 10px;
    height: 24px;
    font-size: 7px;
    letter-spacing: 0.3px;
    margin: 2px 0;
    min-width: 40px;
    max-width: 80px;
  }

  /* 매우 작은 모바일 (width < 360px) */
  @media (max-width: 359px) {
    padding: 4px 8px;
    height: 20px;
    font-size: 6px;
    letter-spacing: 0.2px;
    margin: 1px 0;
    min-width: 35px;
    max-width: 70px;
  }

  /* 극소 모바일 (width < 320px) */
  @media (max-width: 319px) {
    padding: 3px 6px;
    height: 18px;
    font-size: 5px;
    letter-spacing: 0.1px;
    margin: 1px 0;
    min-width: 30px;
    max-width: 60px;
  }
`

// Function to get clean flat button colors
const getCleanButtonColor = (index: number): string => {
  const colors = [
    '#6c757d', // 기본 회색
    '#3b82f6', // 파란색 (코디 선택용)
    '#dc3545', // 빨간색 (삭제용)
    '#28a745', // 초록색 (저장용)
    '#ffc107', // 노란색
    '#17a2b8', // 청록색
  ]
  return colors[index % colors.length]
}

// Function to get clean button hover colors
const getCleanButtonHoverColor = (index: number): string => {
  const colors = [
    '#5a6268', // 기본 회색 호버
    '#2563eb', // 파란색 호버
    '#c82333', // 빨간색 호버
    '#218838', // 초록색 호버
    '#e0a800', // 노란색 호버
    '#138496', // 청록색 호버
  ]
  return colors[index % colors.length]
}

export default CategoryTabs
