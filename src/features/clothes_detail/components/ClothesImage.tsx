import sampleImage from '@/common/assets/의류_예시이미지_1.webp'

type ClothesImageProps = {
  src?: string
  alt?: string
}

export default function ClothesImage({ src, alt }: ClothesImageProps) {
  return (
    <div className="clothes-image">
      <img src={src || sampleImage} alt={alt || '의류 이미지'} />
    </div>
  )
}
