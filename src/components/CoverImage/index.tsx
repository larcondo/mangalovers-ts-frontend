import style from "./index.module.css";
import { useState } from "react";
import coverNotFound from "@assets/cover-not-found.jpg";
const SERVER_IMG_PREFIX = "http://localhost:3010";

interface CoverImageProps {
  url: string | undefined;
}

const CoverImage = ({ url }: CoverImageProps) => {
  const [loaded, setLoaded] = useState<boolean>(false);
  const coverUrl = !url ? coverNotFound : `${SERVER_IMG_PREFIX}${url}`;

  const imgClass = `${style.coverimg} ${loaded ? style.loaded : style.loading}`;

  return (
    <img
      src={coverUrl}
      alt="Cover"
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={imgClass}
    />
  );
};

export default CoverImage;
