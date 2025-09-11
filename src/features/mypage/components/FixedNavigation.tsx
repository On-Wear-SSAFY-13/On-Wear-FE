import React from 'react'
import styled from '@emotion/styled'

interface FixedNavigationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const FixedNavigation: React.FC<FixedNavigationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <FixedNavigationBar>
      {Array.from({ length: totalPages }, (_, index) => (
        <NavigationButton
          key={index + 1}
          $active={currentPage === index + 1}
          onClick={() => onPageChange(index + 1)}
        />
      ))}
    </FixedNavigationBar>
  )
}

const FixedNavigationBar = styled.div`
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 100;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 12px 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    right: 10px;
    padding: 8px 6px;
    gap: 6px;
  }
`

const NavigationButton = styled.button<{ $active?: boolean }>`
  width: 8px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: ${(props) =>
    props.$active ? '#404040' : 'rgba(140, 140, 140, 0.3)'};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) =>
      props.$active ? '#333' : 'rgba(140, 140, 140, 0.6)'};
    transform: scaleY(1.1);
  }

  @media (max-width: 768px) {
    width: 6px;
    height: 20px;
  }
`

export default FixedNavigation
