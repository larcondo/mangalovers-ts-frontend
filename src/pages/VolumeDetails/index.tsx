import { useLoaderData } from "react-router-dom";

interface VolumeDetailsParams {
  id: string;
}

const VolumeDetails = () => {
  const { id } = useLoaderData() as VolumeDetailsParams;

  return(
    <div>
      <h1>VolumeDetails Page</h1>
      <p>Volume id: { id }</p>
    </div>
  )
}

export default VolumeDetails