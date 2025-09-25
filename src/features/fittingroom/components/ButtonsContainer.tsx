import styled from '@emotion/styled'
import { memo } from 'react'

interface ButtonsContainerProps {
  activeTab: 'wishlist' | 'mycodi'
  isSelectionMode?: boolean
  isDeleteMode?: boolean
  onSelectClick?: () => void
  onSaveClick?: () => void
  onCancelClick?: () => void
  canSave?: boolean
  onDeleteClick?: () => void
  onDeleteSaveClick?: () => void
  onDeleteCancelClick?: () => void
  canDelete?: boolean
}

const ButtonsContainer = memo(
  ({
    activeTab,
    isSelectionMode = false,
    isDeleteMode = false,
    onSelectClick,
    onSaveClick,
    onCancelClick,
    canSave = false,
    onDeleteClick,
    onDeleteSaveClick,
    onDeleteCancelClick,
    canDelete = false,
  }: ButtonsContainerProps) => {
    return (
      <CoordinationActionsContainer>
        {activeTab === 'wishlist' ? (
          // 찜목록 탭: 코디 선택 버튼만 표시
          isSelectionMode ? (
            <ActionButtonGroup>
              <CoordinationActionButton
                onClick={onSaveClick}
                disabled={!canSave}
                colorIndex={1}
                width="100px"
              >
                코디 저장
              </CoordinationActionButton>
              <CoordinationActionButton
                onClick={onCancelClick}
                disabled={false}
                colorIndex={1}
                width="80px"
              >
                취소
              </CoordinationActionButton>
            </ActionButtonGroup>
          ) : (
            <CoordinationActionButton
              onClick={onSelectClick}
              disabled={false}
              colorIndex={1}
              width="120px"
            >
              코디 선택
            </CoordinationActionButton>
          )
        ) : // 내 코디 탭: 코디 삭제 버튼 표시
        isDeleteMode ? (
          <ActionButtonGroup>
            <CoordinationActionButton
              onClick={onDeleteSaveClick}
              disabled={!canDelete}
              colorIndex={2}
              width="100px"
            >
              삭제
            </CoordinationActionButton>
            <CoordinationActionButton
              onClick={onDeleteCancelClick}
              disabled={false}
              colorIndex={1}
              width="80px"
            >
              취소
            </CoordinationActionButton>
          </ActionButtonGroup>
        ) : (
          <CoordinationActionButton
            onClick={onDeleteClick}
            disabled={false}
            colorIndex={2}
            width="120px"
          >
            코디 삭제
          </CoordinationActionButton>
        )}
      </CoordinationActionsContainer>
    )
  },
)

ButtonsContainer.displayName = 'ButtonsContainer'

// 코디 선택/삭제 버튼 컨테이너 - GridContainer와 시각적 정렬을 위한 우측 여백 적용
const CoordinationActionsContainer = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 50px 16px 20px; /* GridContainer와 동일한 우측 여백 적용 */
  background: transparent;
  z-index: 10;
  min-height: 60px;
  flex-shrink: 0; /* 크기 고정 */

  @media (max-width: 768px) {
    padding: 14px 40px 14px 18px; /* 모바일에서도 우측 여백 유지 */
    gap: 10px;
    min-height: 56px;
  }

  @media (max-width: 480px) {
    padding: 12px 35px 12px 16px; /* 작은 화면에서도 우측 여백 유지 */
    gap: 8px;
    min-height: 52px;
  }
`

// 액션 버튼 그룹
const ActionButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 767px) {
    gap: 6px;
  }

  @media (max-width: 480px) {
    gap: 4px;
    flex-wrap: wrap;
    justify-content: center;
  }
`

// 코디 액션 버튼 인터페이스
interface CoordinationActionButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  colorIndex?: number
  width?: string
  className?: string
  title?: string
}

// 코디 액션 버튼 컴포넌트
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
  padding: 12px 24px;
  margin: 0;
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
  height: 44px;
  font-size: 12px;
  font-family: 'NanumSquare', sans-serif;
  font-weight: 700;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  pointer-events: ${(props) => (props.disabled ? 'none' : 'auto')};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
  white-space: nowrap;
  min-width: 80px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);

  &:hover:not(:disabled) {
    background: ${(props) => getCleanButtonHoverColor(props.colorIndex)};
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
    transform: translateY(-2px);
    border-color: rgba(255, 255, 255, 0.2);
  }

  &:active:not(:disabled) {
    transform: translateY(-1px);
    transition: all 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.4);
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    height: 40px;
    font-size: 11px;
    letter-spacing: 1.2px;
    min-width: 70px;
  }

  @media (max-width: 480px) {
    padding: 8px 16px;
    height: 36px;
    font-size: 10px;
    letter-spacing: 1px;
    min-width: 60px;
    max-width: 90px;
  }
`

// 버튼 색상 함수들
const getCleanButtonColor = (index: number): string => {
  const colors = [
    '#404650', // 기본 다크 그레이 (프로젝트 색상)
    '#a8e840', // 라임 그린 (프로젝트 시그니처 색상 - 코디 선택용)
    '#ff4757', // 모던 레드 (삭제용)
    '#a8e840', // 라임 그린 (저장용)
    '#ffd700', // 골드 (강조용)
    '#00d2d3', // 네온 시안
  ]
  return colors[index % colors.length]
}

const getCleanButtonHoverColor = (index: number): string => {
  const colors = [
    '#4a525a', // 다크 그레이 호버 (더 밝게)
    '#92d82f', // 라임 그린 호버 (더 진하게)
    '#ff3742', // 모던 레드 호버 (더 진하게)
    '#92d82f', // 라임 그린 호버 (저장용)
    '#ffcd02', // 골드 호버 (더 진하게)
    '#00b8b9', // 네온 시안 호버 (더 진하게)
  ]
  return colors[index % colors.length]
}

export default ButtonsContainer
