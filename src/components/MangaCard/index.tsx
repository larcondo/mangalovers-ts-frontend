import styles from "./index.module.css";
import { Link } from "react-router-dom";
import { Series } from "@/types";
import CoverImage from "@components/CoverImage";

interface MangaCardProps {
  series: Series;
}

const MangaCard = ({ series }: MangaCardProps) => {
  return (
    <div className={styles.mangaCard}>
      <Link to={`/series/${series.id}`}>
        <div className={styles.mangaCover}>
          <CoverImage url={series.urlCover} />
        </div>
        <p>{series.name.toUpperCase()}</p>
      </Link>
    </div>
  );
};

export default MangaCard;
