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
  padding: 12px 32px;
  border: ${(props) =>
    props.$active ? '2px solid #0066ff' : '2px solid transparent'};
  border-radius: 8px;
  background: ${(props) =>
    props.$active
      ? 'linear-gradient(145deg, #0066ff 0%, #0080ff 100%)'
      : 'rgba(255, 255, 255, 0.1)'};
  color: ${(props) => (props.$active ? 'white' : '#666')};
  font-family: 'NanumSquare', sans-serif;
  font-weight: ${(props) => (props.$active ? 800 : 600)};
  font-size: 16px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
  box-shadow: ${(props) =>
    props.$active
      ? '0 8px 24px rgba(0, 102, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
      : '0 4px 12px rgba(0, 0, 0, 0.1)'};
  position: relative;
  overflow: hidden;
  text-transform: uppercase;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) =>
      props.$active
        ? '0 12px 32px rgba(0, 102, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
        : '0 8px 24px rgba(0, 0, 0, 0.15)'};

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0);
  }
`

export default TabButtons
