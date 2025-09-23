/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

type CategoryType = 'upper' | 'lower'

interface Category {
  key: string
  label: string
}

interface CategoryTabsProps {
  selectedCategory: CategoryType
  activeSection: string
  categories: Category[]
  onCategoryChange: (category: CategoryType) => void
  onSubCategoryClick: (subCategory: string) => void
}

export default function CategoryTabs({
  selectedCategory,
  activeSection,
  categories,
  onCategoryChange,
  onSubCategoryClick,
}: CategoryTabsProps) {
  return (
    <div css={stickyTabsStyle}>
      <div css={categoryTabsStyle}>
        <button
          css={[
            categoryTabStyle,
            selectedCategory === 'upper' && activeCategoryTabStyle,
          ]}
          onClick={() => onCategoryChange('upper')}
        >
          Upper
        </button>
        <button
          css={[
            categoryTabStyle,
            selectedCategory === 'lower' && activeCategoryTabStyle,
          ]}
          onClick={() => onCategoryChange('lower')}
        >
          Lower
        </button>
      </div>

      {/* 구분선 */}
      <div css={categoryDividerStyle}></div>

      {/* 하위 카테고리 버튼들 */}
      <div css={subCategoryContainerStyle}>
        {categories.map((category) => {
          const sectionId = `${selectedCategory}/${category.key}`
          const isActive = activeSection === sectionId
          return (
            <button
              key={category.key}
              css={[
                subCategoryButtonStyle,
                isActive && activeSubCategoryButtonStyle,
              ]}
              onClick={() => onSubCategoryClick(category.key)}
            >
              {category.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const stickyTabsStyle = css`
  background: #0f1115;
  padding: 24px 0; /* 영역 조금 더 확보 */
  border-bottom: 1px solid #1f232b;
`

const categoryTabsStyle = css`
  display: flex;
  justify-content: center;
  margin-bottom: 0;
`

const categoryDividerStyle = css`
  width: 100%;
  height: 1px;
  background: #1f232b;
  margin-bottom: 24px;
`

const categoryTabStyle = css`
  padding: 16px 28px; /* 탭 터치 영역 확대 */
  border: none;
  background: transparent;
  font-size: 22px; /* 글자 조금 더 크게 */
  font-weight: 700; /* 더 두껍게 */
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    color: #e5e7eb;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: #e5e7eb;
    transition: width 0.3s ease;
  }
`

const activeCategoryTabStyle = css`
  color: #e5e7eb;

  &::after {
    width: 100%;
  }
`

const subCategoryContainerStyle = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
`

const subCategoryButtonStyle = css`
  padding: 10px 16px;
  border: 1px solid #2a2f3a;
  background: #12151b;
  border-radius: 0; /* 직각 */
  font-size: 15px;
  font-weight: 600;
  color: #9ca3af;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
  letter-spacing: 0.2px;

  &:hover {
    border-color: #3b82f6;
    background: #161a22;
    color: #e5e7eb;
  }

  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
`

const activeSubCategoryButtonStyle = css`
  background: transparent;
  color: #ffffff;
  border: 2px solid #2563eb;
  box-shadow: none;
`
