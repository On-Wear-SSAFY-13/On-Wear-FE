import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import '@/common/styles/navbar.css'
import Logo from '@/common/components/Logo'

export function Navbar() {
  // 로그인 상태 (임시): 추후 전역 상태/Context/Recoil/Zustand로 교체 가능
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    'nav-link' + (isActive ? ' active' : '')

  return (
    <header className="header">
      <div className="inner">
        {/* Left: 로고 */}
        <Logo />

        {/* Right: 액션 영역 */}
        <div className="actions">
          <NavLink to="/search" className={linkCls}>
            🔍︎
          </NavLink>

          <NavLink to="/fittingroom" className={linkCls}>
            Fitting
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/mypage" className={linkCls}>
              MyPage
            </NavLink>
          )}

          {!isLoggedIn ? (
            <button
              type="button"
              className="primary-btn"
              onClick={() => {
                alert('로그인 모달 오픈 예정')
                setIsLoggedIn(true) // 로그인 성공했다고 가정
              }}
            >
              <i className="fi fi-brands-google"></i>
              LOGIN
            </button>
          ) : (
            <button
              type="button"
              className="primary-btn"
              onClick={() => {
                alert('로그아웃 처리')
                setIsLoggedIn(false)
              }}
            >
              LOGOUT
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
