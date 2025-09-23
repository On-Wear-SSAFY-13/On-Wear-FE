import styled from '@emotion/styled'

interface TabButtonsProps {
  activeTab: 'wishlist' | 'mycodi'
  onTabClick: (tab: 'wishlist' | 'mycodi') => void
}

const TabButtons = ({ activeTab, onTabClick }: TabButtonsProps) => {
  return (
    <TabContainer>
      <TabButtonsWrapper>
        <Tab
          $active={activeTab === 'wishlist'}
          onClick={() => onTabClick('wishlist')}
        >
          LIKES
        </Tab>
        <Tab
          $active={activeTab === 'mycodi'}
          onClick={() => onTabClick('mycodi')}
        >
          OUTFITS
        </Tab>
      </TabButtonsWrapper>
    </TabContainer>
  )
}

const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
  background: transparent;
`

const TabButtonsWrapper = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
`

const Tab = styled.button<{ $active?: boolean }>`
  padding: 16px 32px;
  border: none;
  background: ${(props) => (props.$active ? '#f8f9fa' : 'transparent')};
  color: ${(props) => (props.$active ? '#212529' : '#6c757d')};
  font-family: 'NanumSquare', sans-serif;
  font-weight: ${(props) => (props.$active ? '700' : '500')};
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-radius: 8px;

  &:hover {
    color: #212529;
    background: #f8f9fa;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: ${(props) => (props.$active ? '60%' : '0')};
    height: 2px;
    background: #212529;
    transition: width 0.3s ease;
    border-radius: 1px;
  }

  &:hover::after {
    width: 60%;
  }

  @media (max-width: 768px) {
    padding: 12px 24px;
    font-size: 14px;
  }
`

export default TabButtons
