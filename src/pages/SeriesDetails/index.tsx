import { useLoaderData } from "react-router-dom";

interface SeriesDetailsParams {
  id: string;
}

const SeriesDetails = () => {
  const { id } = useLoaderData() as SeriesDetailsParams;

  return(
    <div>
      <h1>SeriesDetails Page</h1>
      <p>Serie id: { id }</p>
    </div>
  )
}

export default SeriesDetails