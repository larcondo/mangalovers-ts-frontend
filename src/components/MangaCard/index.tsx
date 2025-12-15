import "./index.css";
import { Link } from "react-router-dom";
import { Series } from "@/types";
import CoverImage from "@components/CoverImage";

interface MangaCardProps {
  series: Series;
}

const MangaCard = ({ series }: MangaCardProps) => {
  return (
    <div className="manga-card">
      <Link to={`/series/${series.id}`}>
        <div className="manga-cover">
          <CoverImage url={series.urlCover} />
        </div>
        <p>{series.name.toUpperCase()}</p>
      </Link>
    </div>
  );
};

export default MangaCard;
