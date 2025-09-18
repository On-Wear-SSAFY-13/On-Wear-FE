/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Logo from '@/common/navbar/Logo'
import Google from '@/common/assets/Google__G__logo.svg'
import { useAuthStore, startGoogleLogin } from '@/common/auth'
import SearchModal from '@/features/search/pages/SearchModal'

export default function MainMenu() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, logout: storeLogout } = useAuthStore()
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const isActive = (path: string) => {
    const currentPath = location.pathname.toLowerCase()
    const checkPath = path.toLowerCase()
    return (
      currentPath.startsWith(checkPath) ||
      (checkPath === '/hotitems' && currentPath === '/')
    )
  }

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSearchModalClose = () => {
    setIsSearchModalOpen(false)
  }

  return (
    <nav css={containerStyle}>
      <div css={logoContainerStyle}>
        <Logo />
      </div>

      <div css={menuItemsStyle}>
        <button
          css={[
            menuItemStyle,
            location.pathname === '/search' && activeMenuItemStyle,
          ]}
          onClick={handleSearchClick}
        >
          🔍︎ Search
          <span css={descriptionStyle}>원하는 상품을 검색해보세요</span>
        </button>

        <button
          css={[menuItemStyle, isActive('/hotitems') && activeMenuItemStyle]}
          onClick={() => navigate('/HotItems')}
        >
          Hot Items
          <span css={descriptionStyle}>
            요즘 가장 인기 있는 카테고리별 아이템을 확인해요
          </span>
        </button>

        <button
          css={[menuItemStyle, isActive('/recommend') && activeMenuItemStyle]}
          onClick={() => navigate('/recommend')}
        >
          Recommend
          <span css={descriptionStyle}>
            취향 기반 맞춤 추천 아이템을 만나보세요
          </span>
        </button>

        <button
          css={[menuItemStyle, isActive('/mypage') && activeMenuItemStyle]}
          onClick={() =>
            isLoggedIn ? navigate('/mypage') : startGoogleLogin()
          }
        >
          MyPage
          <span css={descriptionStyle}>
            {isLoggedIn
              ? '내 마네킹, 찜, 코디를 관리하고 시도해봐요'
              : '로그인하여 마이페이지를 이용해보세요'}
          </span>
        </button>
      </div>

      <div css={authContainerStyle}>
        {!isLoggedIn ? (
          <button css={googleButtonStyle} onClick={startGoogleLogin}>
            <img src={Google} alt="Google Logo" css={googleLogoStyle} />
            Sign In with Google
          </button>
        ) : (
          <button css={logoutButtonStyle} onClick={storeLogout}>
            Logout
          </button>
        )}
      </div>

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={handleSearchModalClose}
      />
    </nav>
  )
}

const containerStyle = css`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  height: 100%;
`

const logoContainerStyle = css`
  padding: 16px;
  margin-left: -16px;
  margin-bottom: 32px;
`

const menuItemsStyle = css`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
`

const menuItemStyle = css`
  width: 100%;
  text-align: left;
  padding: 16px;
  background: none;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;

  &:hover {
    background: #072bed;
    transform: translateX(8px);
    color: white;
    box-shadow: 0 2px 8px rgba(7, 43, 237, 0.2);

    span {
      color: rgba(255, 255, 255, 0.8);
    }
  }
`

const activeMenuItemStyle = css`
  background: #072bed;
  transform: translateX(8px);
  color: white;
  box-shadow: 0 2px 8px rgba(7, 43, 237, 0.2);

  span {
    color: rgba(255, 255, 255, 0.8);
  }

  &:hover {
    transform: translateX(8px) scale(1.02);
  }
`

const descriptionStyle = css`
  font-size: 12px;
  font-weight: 400;
  color: #868e96;
  transition: color 0.3s ease;
`

const authContainerStyle = css`
  margin-top: auto;
  padding: 16px 0;
  border-top: 1px solid #eee;
`

const googleButtonStyle = css`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  color: #333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: #f8f9fa;
    border-color: #adb5bd;
  }
`

const googleLogoStyle = css`
  width: 18px;
  height: 18px;
`

const logoutButtonStyle = css`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f8f9fa;
  color: #333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f3f5;
    border-color: #adb5bd;
  }
  gap: 16px;
`

// const cardStyle = css`
//   position: relative;
//   border-radius: 16px;
//   overflow: hidden;
//   padding: 20px;
//   cursor: pointer;
//   background: #f8f9fa;
//   transition: all 200ms ease;

//   &:hover {
//     background: #f1f3f5;
//     transform: translateX(8px);
//   }

//   &:hover > .overlay {
//     opacity: 1;
//   }
// `

// const titleStyle = css`
//   color: #343a40;
//   font-weight: 700;
//   font-size: 20px;
//   margin-bottom: 8px;
// `

// const overlayStyle = css`
//   opacity: 0;
//   transition: opacity 200ms ease;
// `

// const overlayTextStyle = css`
//   color: #868e96;
//   font-size: 14px;
//   line-height: 1.4;
// `
