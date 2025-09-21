import styled from '@emotion/styled'

interface CategoryTabsProps {
  activeCategory: '전체' | '상의' | '하의'
  onCategoryClick: (category: '전체' | '상의' | '하의') => void
}

const CategoryTabs = ({
  activeCategory,
  onCategoryClick,
}: CategoryTabsProps) => {
  return (
    <CategoryTabContainer>
      <CategoryTabButtons>
        <CategoryTab
          $active={activeCategory === '전체'}
          onClick={() => onCategoryClick('전체')}
        >
          전체
        </CategoryTab>
        <CategoryTab
          $active={activeCategory === '상의'}
          onClick={() => onCategoryClick('상의')}
        >
          상의
        </CategoryTab>
        <CategoryTab
          $active={activeCategory === '하의'}
          onClick={() => onCategoryClick('하의')}
        >
          하의
        </CategoryTab>
      </CategoryTabButtons>
    </CategoryTabContainer>
  )
}

const CategoryTabContainer = styled.div`
  margin-bottom: 10px; /* FHD 호환성을 위해 기본 여백 대폭 축소 */
  padding: 6px 0; /* 패딩도 축소하여 컴팩트하게 */

  /* 큰 화면 (height ≥ 1200px) - 4K, 큰 모니터 */
  @media (min-height: 1200px) {
    margin-bottom: 16px;
    padding: 8px 0;
  }

  /* 중간 화면 (height: 900px-1199px) - QHD, 큰 노트북 */
  @media (min-height: 900px) and (max-height: 1199px) {
    margin-bottom: 12px;
    padding: 6px 0;
  }

  /* 표준 화면 (height: 768px-899px) - FHD, 표준 노트북 */
  @media (min-height: 768px) and (max-height: 899px) {
    margin-bottom: 8px; /* FHD에서 더 컴팩트하게 */
    padding: 4px 0;
  }

  /* 작은 화면 (height < 768px) - HD, 작은 노트북, 태블릿 */
  @media (max-height: 767px) {
    margin-bottom: 6px;
    padding: 4px 0;
  }

  /* 모바일 너비 추가 고려 */
  @media (max-width: 480px) {
    margin-bottom: 8px;
    padding: 4px 0;
  }
`

const CategoryTabButtons = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 100px;
  padding: 6px;
  width: 310px;
  height: 40px;
  align-items: center;
  box-shadow: 0 4px 20px rgba(39, 75, 201, 0.12);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 25px rgba(39, 75, 201, 0.2);
    transform: translateY(-1px);
  }

  /* 데스크탑 (1200px 이상) */
  @media (min-width: 1201px) {
    height: 38px;
    padding: 7px;
    width: 310px;
  }

  /* 노트북 화면 (769px ~ 1200px) */
  @media (min-width: 769px) and (max-width: 1200px) {
    height: 33px;
    padding: 5px;
    width: 285px;
  }

  /* 태블릿 (769px 이하) */
  @media (max-width: 768px) {
    height: 36px;
    padding: 6px;
    width: 300px;
  }

  /* 모바일 (480px 이하) */
  @media (max-width: 480px) {
    height: 34px;
    padding: 5px;
    width: 280px;
  }
`

const CategoryTab = styled.button<{ $active?: boolean }>`
  flex: 1;
  height: 28px;
  border: none;
  border-radius: 100px;
  background: ${(props) =>
    props.$active
      ? 'linear-gradient(135deg, #274bc9 0%, #3b82f6 50%, #93c5fd 100%)'
      : 'transparent'};
  color: ${(props) => (props.$active ? 'white' : '#6b7280')};
  font-family: 'NanumSquare', sans-serif;
  font-weight: ${(props) => (props.$active ? 700 : 500)};
  font-size: 11px;
  letter-spacing: ${(props) => (props.$active ? '0.2px' : '0px')};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  position: relative;
  box-shadow: ${(props) =>
    props.$active ? '0 2px 10px rgba(39, 75, 201, 0.3)' : 'none'};

  &:hover {
    background: ${(props) =>
      props.$active
        ? 'linear-gradient(135deg, #274bc9 0%, #3b82f6 50%, #93c5fd 100%)'
        : 'rgba(39, 75, 201, 0.1)'};
    transform: ${(props) => (props.$active ? 'translateY(-1px)' : 'none')};
    box-shadow: ${(props) =>
      props.$active
        ? '0 4px 15px rgba(39, 75, 201, 0.4)'
        : '0 2px 8px rgba(39, 75, 201, 0.15)'};
  }

  &:active {
    transform: translateY(0);
  }

  /* 데스크탑 (1200px 이상) */
  @media (min-width: 1201px) {
    height: 26px;
    font-size: 12px;
    min-height: 26px;
  }

  /* 노트북 화면 (769px ~ 1200px) */
  @media (min-width: 769px) and (max-width: 1200px) {
    height: 21px;
    font-size: 10px;
    min-height: 21px;
  }

  /* 태블릿 (769px 이하) */
  @media (max-width: 768px) {
    height: 24px;
    font-size: 11px;
    min-height: 24px;
  }

  /* 모바일 (480px 이하) */
  @media (max-width: 480px) {
    height: 22px;
    font-size: 10px;
    min-height: 22px;
  }
`

export default CategoryTabs
