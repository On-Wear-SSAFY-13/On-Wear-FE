import styled from '@emotion/styled'
import { css } from '@emotion/react'
import { Download } from 'lucide-react'
import TutorialTooltip from './TutorialTooltip'

interface ActionButtonsProps {
  onUploadClick: () => void
  onDeleteClick: () => void
  onSaveClick: () => void
  onSelectClick: () => void
  onDownloadClick: () => void
  isSelectionMode: boolean
  canSave: boolean
  isUploading?: boolean
  isDeleting?: boolean
  isDownloading?: boolean
  isDefaultMannequin?: boolean // 디폴트 마네킹인지 여부
}

const ActionButtons = ({
  onUploadClick,
  onDeleteClick,
  onSaveClick,
  onSelectClick,
  onDownloadClick,
  isSelectionMode,
  canSave,
  isUploading = false,
  isDeleting = false,
  isDownloading = false,
  isDefaultMannequin = false,
}: ActionButtonsProps) => {
  return (
    <ActionButtonsContainer>
      <TutorialTooltip
        content="나만의 마네킹 이미지를 업로드하여 가상 피팅을 체험해보세요"
        position="top"
        disabled={isUploading || isDeleting}
      >
        <UploadButton
          onClick={onUploadClick}
          disabled={isUploading || isDeleting}
        >
          {isUploading ? '변경 중...' : '마네킹 이미지 등록'}
        </UploadButton>
      </TutorialTooltip>

      <TutorialTooltip
        content="현재 등록된 마네킹 이미지를 삭제하고 기본 이미지로 되돌립니다"
        position="top"
        disabled={isDeleting || isUploading || isDefaultMannequin}
      >
        <DeleteButton
          onClick={onDeleteClick}
          disabled={isDeleting || isUploading || isDefaultMannequin}
        >
          {isDeleting ? '삭제 중...' : '마네킹 이미지 삭제'}
        </DeleteButton>
      </TutorialTooltip>

      {isSelectionMode ? (
        <TutorialTooltip
          content="선택한 의류 아이템을 조합하여 나만의 코디로 저장합니다"
          position="top"
          disabled={!canSave}
        >
          <SaveButton onClick={onSaveClick} disabled={!canSave}>
            코디 저장
          </SaveButton>
        </TutorialTooltip>
      ) : (
        <TutorialTooltip
          content="찜한 의류를 선택하여 나만의 코디를 저장할 수 있습니다"
          position="top"
        >
          <SelectButton onClick={onSelectClick}>코디 선택</SelectButton>
        </TutorialTooltip>
      )}

      <TutorialTooltip
        content="현재 마네킹 이미지를 내 기기에 저장합니다"
        position="top"
        disabled={isDownloading}
      >
        <DownloadButton
          onClick={onDownloadClick}
          disabled={isDownloading}
          title={isDownloading ? '다운로드 중...' : '마네킹 이미지 다운로드'}
        >
          <Download
            style={{
              width: '16px',
              height: '16px',
              color: '#ffffff',
              strokeWidth: 1.5,
              opacity: isDownloading ? 0.6 : 1,
            }}
          />
        </DownloadButton>
      </TutorialTooltip>
    </ActionButtonsContainer>
  )
}

// Base button styles
const BaseButtonStyles = css`
  font-family: 'NanumSquare', sans-serif;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

// Powerful gradient button style for 힘한 느낌
const createPowerfulGradientEffect = (gradientColors: string) => css`
  color: white;
  border-radius: 12px;
  padding: 12px 24px;
  background: ${gradientColors};
  transition: all 0.3s ease;
  position: relative;
  border: none;
  outline: none;
  box-shadow: 0 4px 20px rgba(39, 75, 201, 0.4);
  overflow: hidden;
  font-weight: 700;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(39, 75, 201, 0.6);

    &:before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(39, 75, 201, 0.5);
  }

  &:disabled {
    background: linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%);
    color: #6b7280;
    box-shadow: none;
    transform: none;

    &:before {
      display: none;
    }
  }
`

const ActionButtonsContainer = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
  padding: 20px 28px;
  position: sticky;
  bottom: 20px;
  z-index: 10;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(15px);
  border-radius: 28px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.6);

  /* 미묘한 테두리 효과 */
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.08) 0%,
      rgba(139, 92, 246, 0.05) 100%
    );
    border-radius: 29px;
    z-index: -1;
  }

  @media (max-width: 768px) {
    padding: 16px 20px;
    gap: 12px;
    border-radius: 24px;

    &::before {
      border-radius: 26px;
    }
  }
`

const UploadButton = styled.button<{ disabled?: boolean }>`
  ${BaseButtonStyles}
  ${createPowerfulGradientEffect(
    'linear-gradient(135deg, #274bc9 0%, #3b82f6 50%, #93c5fd 100%)',
  )}
  width: 140px;
  height: 48px;
  font-size: 11px;
`

const DeleteButton = styled.button<{ disabled?: boolean }>`
  ${BaseButtonStyles}
  ${createPowerfulGradientEffect(
    'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f87171 100%)',
  )}
  width: 140px;
  height: 48px;
  font-size: 11px;
`

const SaveButton = styled.button<{ disabled?: boolean }>`
  ${BaseButtonStyles}
  ${createPowerfulGradientEffect(
    'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
  )}
  width: 100px;
  height: 48px;
  font-size: 12px;
`

const SelectButton = styled.button`
  ${BaseButtonStyles}
  ${createPowerfulGradientEffect(
    'linear-gradient(135deg, #274bc9 0%, #3b82f6 50%, #93c5fd 100%)',
  )}
  width: 100px;
  height: 48px;
  font-size: 12px;
`

const DownloadButton = styled.button<{ disabled?: boolean }>`
  font-family: 'NanumSquare', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  appearance: none;
  background: ${(props) =>
    props.disabled
      ? 'linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%)'
      : 'linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #fbbf24 100%)'};
  color: ${(props) => (props.disabled ? '#6b7280' : '#ffffff')};
  border-radius: 50%;
  border: none;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  position: relative;
  transition: all 0.3s ease;
  box-shadow: ${(props) =>
    props.disabled ? 'none' : '0 4px 20px rgba(245, 158, 11, 0.4)'};
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:focus {
    outline: 0;
  }

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(245, 158, 11, 0.6);

    &:before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(245, 158, 11, 0.5);
  }

  &:disabled {
    transform: none;

    &:before {
      display: none;
    }
  }
`

export default ActionButtons
