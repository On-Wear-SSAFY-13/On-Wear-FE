import { Routes, Route } from 'react-router-dom'
import styled from '@emotion/styled'
import FittingRoom from './features/fitting/pages/FittingRoom'
import Navbar from './common/components/NavBar'

const AppContainer = styled.div`
  padding-top: 80px; /* 헤더 높이만큼 여백 추가 */
  min-height: 100vh;
  width: 100vw; /* 전체 화면 너비 사용 */
  overflow-x: hidden; /* 가로 스크롤 방지 */
  margin: 0;
  padding-left: 0;
  padding-right: 0;
`

function App() {
  return (
    <>
      <Navbar />
      <AppContainer>
        <Routes>
          <Route path="/fittingroom" element={<FittingRoom />} />
        </Routes>
      </AppContainer>
    </>
  )
}

export default App
