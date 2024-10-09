import "./index.css";
import { Series } from "../../types";
import CoverImage from "../CoverImage";

interface MangaCardProps {
  series: Series;
}

const MangaCard = ({ series }: MangaCardProps) => {
  return(
    <div className="manga-card">
      <div className="manga-cover">
        { series.urlcover && series.urlcover !== "" && <CoverImage url={series.urlcover} /> }
        { !series.urlcover && <CoverImage url="/series/slamdunk.jpg" /> }
      </div>
      <p>{ series.name }</p>
    </div>
  )
}

export default MangaCard;