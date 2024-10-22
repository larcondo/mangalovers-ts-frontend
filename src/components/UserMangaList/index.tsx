import { UserSerie } from "../../types";
import MangaCard from "../MangaCard";

interface UserMangaListProps {
  series: UserSerie[] | null;
}

const UserMangaList = ({ series }: UserMangaListProps) => {
  if (!series || !series.length) return null;
  
  return(
    <div className="manga-list">
      { series.map( s => <MangaCard key={s.id} series={s.series} /> )}
    </div>
  )
}

export default UserMangaList;