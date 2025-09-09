type ClothesInfoProps = {
  brand: string
  name: string
  price: number
  productUrl: string
  tags?: string[]
  liked: boolean
  onToggleLike: () => void
  onTryOn: () => void
}

function formatPrice(num: number) {
  return num.toLocaleString('ko-KR')
}

export default function ClothesInfo({
  brand,
  name,
  price,
  productUrl,
  tags = [],
  liked,
  onToggleLike,
  onTryOn,
}: ClothesInfoProps) {
  return (
    <div className="clothes-info">
      <hr className="info-divider" />
      <div className="info-meta">
        <div className="info-row">
          <span className="info-label">브랜드명</span>
          <span className="info-text">{brand}</span>
        </div>
        <div className="info-row">
          <span className="info-label">제품명</span>
          <span className="info-text">{name}</span>
        </div>
        <div className="info-row">
          <span className="info-label">가격</span>
          <span className="info-price">₩ {formatPrice(price)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">URL</span>
          <a
            className="info-link"
            href={productUrl}
            target="_blank"
            rel="noreferrer"
          >
            {productUrl}
          </a>
        </div>
      </div>

      <hr className="info-divider" />

      <div className="info-tags">
        {tags.map((t) => (
          <span key={t} className="info-chip">
            {t}
          </span>
        ))}
      </div>

      <div className="info-actions">
        <button className="info-btn outline" onClick={onToggleLike}>
          {liked ? '찜 해제' : '찜하기'}
        </button>
        <button className="info-btn solid" onClick={onTryOn}>
          시착해보기
        </button>
      </div>
    </div>
  )
}
