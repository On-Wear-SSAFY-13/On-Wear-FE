/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState } from 'react'

type MannequinDisplayProps = {
  uploadedImage?: string | null
  onImageUpload?: (event: React.ChangeEvent<HTMLInputElement> | any) => void
}

export default function MannequinDisplay({ uploadedImage, onImageUpload }: MannequinDisplayProps) {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    const items = e.dataTransfer.items
    let fileToProcess: File | null = null
    
    // 파일이 직접 드롭된 경우
    if (files.length > 0) {
      fileToProcess = files[0]
    }
    // 드래그된 항목들을 확인 (URL 또는 파일)
    else if (items.length > 0) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i]
        
        // 이미지 파일인 경우
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          fileToProcess = item.getAsFile()
          break
        }
        // 이미지 URL인 경우 (브라우저에서 이미지를 드래그할 때)
        else if (item.kind === 'string' && item.type === 'text/uri-list') {
          item.getAsString((url) => {
            if (url && (url.startsWith('http') || url.startsWith('data:'))) {
              const event = {
                target: {
                  files: null,
                  value: url
                }
              } as any
              onImageUpload?.(event)
            }
          })
          return // 비동기 처리이므로 여기서 종료
        }
      }
    }
    
    // 파일이 있으면 업로드 처리
    if (fileToProcess && fileToProcess.type.startsWith('image/')) {
      const event = {
        target: {
          files: [fileToProcess]
        }
      } as any
      onImageUpload?.(event)
    }
  }

  return (
    <div 
      css={containerStyle}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div css={mannequinContainerStyle}>
        {uploadedImage ? (
          <img 
            src={uploadedImage} 
            alt="Uploaded Image" 
            css={uploadedImageStyle}
          />
        ) : (
          <div css={[uploadPlaceholderStyle, isDragOver && dragOverStyle]}>
            <input
              type="file"
              accept="image/*"
              onChange={onImageUpload}
              css={fileInputStyle}
              id="mannequin-upload"
            />
            <label htmlFor="mannequin-upload" css={uploadLabelStyle}>
              <div css={uploadTextStyle}>
                <span css={uploadIconStyle}>📷</span>
                <p>{isDragOver ? '이미지를 놓으세요' : '이미지를 업로드하세요'}</p>
                <p css={uploadHintStyle}>또는 클릭하여 파일 선택</p>
              </div>
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

const containerStyle = css`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
`

const mannequinContainerStyle = css`
  position: relative;
  width: 100%;
  height: 100%;
  max-width: 200px;
  max-height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const uploadedImageStyle = css`
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 2px solid #e9ecef;
  background: #fff;
`

const uploadPlaceholderStyle = css`
  width: 100%;
  height: 100%;
  border: 2px dashed #ddd;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  transition: all 0.2s ease-in-out;

  &:hover {
    border-color: #333;
    background: #f5f5f5;
  }
`

const uploadTextStyle = css`
  text-align: center;
  color: #6c757d;
  
  p {
    margin: 8px 0 0 0;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.3px;
  }
`

const uploadHintStyle = css`
  margin: 4px 0 0 0 !important;
  font-size: 12px !important;
  color: #999 !important;
  font-weight: 400 !important;
`

const uploadIconStyle = css`
  font-size: 32px;
  display: block;
  opacity: 0.7;
`

const fileInputStyle = css`
  display: none;
`

const uploadLabelStyle = css`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`

const dragOverStyle = css`
  border-color: #007bff !important;
  background: #e3f2fd !important;
  transform: scale(1.02);
  box-shadow: 0 0 20px rgba(0, 123, 255, 0.3);
`
