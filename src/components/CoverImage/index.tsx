import coverNotFound from "../../assets/cover-not-found.jpg";
const SERVER_IMG_PREFIX = "http://localhost:3010";

interface CoverImageProps {
  url: string | undefined;
}

const CoverImage = ({ url }: CoverImageProps) => {
  const coverUrl = !url ? coverNotFound : `${SERVER_IMG_PREFIX}${url}`;

  return(
    <img src={coverUrl} alt='Cover' loading='lazy' />
  )
}

export default CoverImage;