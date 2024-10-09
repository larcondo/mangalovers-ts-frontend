import "./index.css";
import { Series } from "../../types";
import MangaCard from "../MangaCard";

interface MangaListProps {
  series: Series[] | null;
}

const MangaList = ({ series }: MangaListProps) => {
  if (!series) return null

  return(
    <div className="manga-list">
      {
        series.map( s => {
          return <MangaCard key={s.id} series={s} />
        })
      }
    </div>
  )
}

export default MangaList