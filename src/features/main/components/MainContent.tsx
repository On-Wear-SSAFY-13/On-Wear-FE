/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { useNavigate } from 'react-router-dom'

interface Article {
  category: string
  subCategory?: string
  title: string
  description: string
  date: string
  author: string
  imageUrl?: string
}

export default function MainContent() {
  const navigate = useNavigate()
  const handleArticleClick = (category: string) => {
    switch (category) {
      case 'FITTING':
        navigate('/mypage')
        return
      case 'RECOMMEND':
        navigate('/recommend')
        return
      case 'Image Search':
        navigate('/image-search')
        return
      case 'HOT ITEMS':
        navigate('/HotItems')
        return
      default:
        return
    }
  }
  const featuredArticles: Article[] = [
    {
      category: '',
      title: '나만의 패션 큐레이터\nON-WEAR',
      description: '당신의 취향을 반영한 맞춤형 추천',
      date: '',
      author: '',
    },
    {
      category: 'FITTING',
      title: '사진 속 나에게 옷을 입혀보다',
      description: '가상 피팅으로 미리 경험하는 새로운 스타일',
      date: '',
      author: '',
    },
    {
      category: 'RECOMMEND',
      title: '당신을 위한 맞춤 추천',
      description: '취향 분석을 통한 개인화된 상품 추천',
      date: '',
      author: '',
    },
    {
      category: 'Image Search',
      title: '사진과 유사한 옷들을 한 번에',
      description: '비슷한 스타일을 빠르고 간편하게 찾기기',
      date: '',
      author: '',
    },
    {
      category: 'HOT ITEMS',
      title: '지금 가장 인기있는 아이템',
      description: '카테고리별 주목받는 상품들',
      date: '',
      author: '',
    },
  ]

  return (
    <div css={mainContainerStyle}>
      <section css={firstSectionStyle}>
        <article css={smallArticleStyle} onClick={() => navigate('/recommend')}>
          <img
            className="background-image"
            src="/src/common/assets/gptmodel.png"
            alt="NJZ Fashion"
          />
          <div css={articleContentStyle}>
            <div css={categoryStyle}>{featuredArticles[0].category}</div>
            <h2 css={mainTitleStyle}>{featuredArticles[0].title}</h2>
            <p css={descriptionStyle}>{featuredArticles[0].description}</p>
          </div>
        </article>
        <div css={scrollableArticlesStyle}>
          {featuredArticles.slice(1).map((article, index) => (
            <article
              key={index}
              css={subArticleStyle}
              className={
                index === 0
                  ? 'featured-card'
                  : index === 1
                    ? 'second-card'
                    : index === 2
                      ? 'third-card'
                      : index === 3
                        ? 'fourth-card'
                        : ''
              }
              onClick={() => handleArticleClick(article.category)}
            >
              <div css={articleContentStyle}>
                <div css={categoryStyle}>{article.category}</div>
                <h3 css={subTitleStyle}>{article.title}</h3>
                <p css={descriptionStyle}>{article.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

const mainContainerStyle = css`
  width: 100%;
  height: 100vh;
  background: #fff;
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-snap-type: y mandatory;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.3);
  }
`

const firstSectionStyle = css`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1px;
  background: #eee;
  height: 100vh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
`

const scrollableArticlesStyle = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 1px;
  background: #eee;
  height: 100vh;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.3);
  }
`

const smallArticleStyle = css`
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
  background: #000;
  width: min-content;
  height: 100vh;

  .background-image {
    height: 100%;
    width: auto;
    object-fit: contain;
    background: #000;
  }

  &:hover {
    transform: scale(1.02);
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      // rgba(0, 0, 0, 0.2) 0%,
      // rgba(0, 0, 0, 0.4) 50%,
       // rgba(0, 0, 0, 0.8) 100%
    );
  }
`

const subArticleStyle = css`
  position: relative;
  background: #f8f8f8;
  overflow: hidden;
  cursor: pointer;
  height: calc(100vh / 2);

  &.featured-card {
    background: url('/src/common/assets/kanye1.avif') center/cover;
  }

  &.second-card {
    background: url('/src/common/assets/girl.png') center/cover;
  }

  &.third-card {
    background: url('/src/common/assets/izy.avif') center/cover;
  }

  &.fourth-card {
    background: url('/src/common/assets/tyler.avif') center/cover;
  }

  &:hover {
    transform: scale(1.02);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  }
`

const articleContentStyle = css`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2rem;
  color: #fff;
  z-index: 1;
`

const categoryStyle = css`
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
`

const mainTitleStyle = css`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
  white-space: pre-line;
`

const subTitleStyle = css`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  line-height: 1.3;
`

const descriptionStyle = css`
  font-size: 1rem;
  margin-bottom: 1rem;
  opacity: 0.9;
`
