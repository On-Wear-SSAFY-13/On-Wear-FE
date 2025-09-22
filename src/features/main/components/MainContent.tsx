/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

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
  const featuredArticles: Article[] = [
    {
      category: 'TECH',
      title: '소니 RX1RIII 리뷰, 풀프레임 똑딱이의 전설',
      description: '실제 RX1RII 유저의 후기',
      date: '2025. 09. 22',
      author: '이주형',
    },
    {
      category: 'LIFE',
      title: '창밖이 새로워지는 마법, LX Z:IN 창호 뷰프레임',
      description: '전망 좋은 집의 비결을 물으신다면',
      date: '2025. 09. 18',
      author: '전종현',
    },
    {
      category: 'CULTURE',
      subCategory: '책',
      title: '[book] 망가지지 않고 살아가기 위한 책 5',
      description: '베스트셀러보다 더 재미있는 책 추천 시리즈',
      date: '2025. 09. 18',
      author: '기명균',
    },
  ]

  return (
    <div css={mainContainerStyle}>
      <section css={firstSectionStyle}>
        <article css={smallArticleStyle}>
          <div css={articleContentStyle}>
            <div css={categoryStyle}>{featuredArticles[0].category}</div>
            <h2 css={mainTitleStyle}>{featuredArticles[0].title}</h2>
            <p css={descriptionStyle}>{featuredArticles[0].description}</p>
            <div css={metaStyle}>
              <span>{featuredArticles[0].date}</span>
              <span>{featuredArticles[0].author}</span>
            </div>
          </div>
        </article>
        <div css={doubleArticleStyle}>
          {featuredArticles.slice(1, 3).map((article, index) => (
            <article key={index} css={subArticleStyle}>
              <div css={articleContentStyle}>
                <div css={categoryStyle}>
                  {article.category}
                  {article.subCategory && ` ${article.subCategory}`}
                </div>
                <h3 css={subTitleStyle}>{article.title}</h3>
                <p css={descriptionStyle}>{article.description}</p>
                <div css={metaStyle}>
                  <span>{article.date}</span>
                  <span>{article.author}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section css={secondSectionStyle}>
        <div css={doubleArticleStyle}>
          {featuredArticles.slice(1, 3).map((article, index) => (
            <article key={index} css={subArticleStyle}>
              <div css={articleContentStyle}>
                <div css={categoryStyle}>
                  {article.category}
                  {article.subCategory && ` ${article.subCategory}`}
                </div>
                <h3 css={subTitleStyle}>{article.title}</h3>
                <p css={descriptionStyle}>{article.description}</p>
                <div css={metaStyle}>
                  <span>{article.date}</span>
                  <span>{article.author}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <article css={smallArticleStyle}>
          <div css={articleContentStyle}>
            <div css={categoryStyle}>{featuredArticles[0].category}</div>
            <h2 css={mainTitleStyle}>{featuredArticles[0].title}</h2>
            <p css={descriptionStyle}>{featuredArticles[0].description}</p>
            <div css={metaStyle}>
              <span>{featuredArticles[0].date}</span>
              <span>{featuredArticles[0].author}</span>
            </div>
          </div>
        </article>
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
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: #eee;
  height: 100vh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
`

const secondSectionStyle = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: #eee;
  height: 100vh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
`

const doubleArticleStyle = css`
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 1px;
  background: #eee;
`

const smallArticleStyle = css`
  position: relative;
  background: #f8f8f8;
  overflow: hidden;
  cursor: pointer;

  &:hover {
    background: #fff;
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

const subArticleStyle = css`
  position: relative;
  background: #f8f8f8;
  overflow: hidden;
  cursor: pointer;
  min-height: 50vh;

  &:hover {
    background: #fff;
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

const metaStyle = css`
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  opacity: 0.8;
`
