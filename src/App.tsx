import { Routes, Route } from 'react-router-dom'
import MainPage from '@/features/main/MainPage'
import MyPage from '@/features/mypage/pages/MyPage'
import RecommendPage from '@/features/recommend/RecommendPage'
import Navbar from '@/common/components/NavBar'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/main" element={<MainPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/recommend" element={<RecommendPage />} />
      </Routes>
    </>
  )
}

export default App
