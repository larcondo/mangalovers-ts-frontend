const SERVER_IMG_PREFIX = "http://localhost:3010";

interface CoverImageProps {
  url: string;
}

const CoverImage = ({ url }: CoverImageProps) => {
  if (!url) return null

  return(
    <img src={`${SERVER_IMG_PREFIX}${url}`} alt='Cover' loading='lazy' />
  )
}

export default CoverImage;