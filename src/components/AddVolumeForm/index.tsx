import "./index.css";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_VOLUME } from "@graphql/mutations";
import { NewVolume, LoadedImage, Volume } from "@/types";
import { CreateVolumeResponse, SeriesDetailsResponse } from "@/graphql/types";

import ImageInput from "../ImageInput";
import { SERIES_DETAILS } from "../../graphql/queries";

const initialVolume: NewVolume = {
  number: 1,
  title: "",
  synopsis: "",
  urlCover: "",
  seriesId: "",
  publicationDate: new Date(),
};

interface AddVolumeFormProps {
  seriesId: string;
  onSuccess: React.Dispatch<React.SetStateAction<Volume[] | null>>;
}

const AddVolumeForm = ({ seriesId, onSuccess }: AddVolumeFormProps) => {
  const [volume, setVolume] = useState<NewVolume>({
    ...initialVolume,
    seriesId,
  });
  const [cover, setCover] = useState<LoadedImage | undefined>();

  const [create, { loading }] = useMutation<CreateVolumeResponse>(
    CREATE_VOLUME,
    {
      onError: (err) => console.log(err),
      onCompleted: () => {
        // clean fields
        setVolume({ ...initialVolume, seriesId });
        setCover(undefined);
      },
      update(cache, { data }) {
        const existing = cache.readQuery<SeriesDetailsResponse>({
          query: SERIES_DETAILS,
          variables: { seriesId },
        });
        if (existing && data) {
          const newEntry: SeriesDetailsResponse = {
            ...existing,
            volumesBySeries: [...existing.volumesBySeries, data.addVolume],
          };

          cache.writeQuery<SeriesDetailsResponse>({
            query: SERIES_DETAILS,
            variables: { seriesId },
            data: newEntry,
          });

          onSuccess((prev) => (prev ? [...prev, data.addVolume] : null));
        }
      },
      refetchQueries: [SERIES_DETAILS],
    }
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Subir imagen
    if (cover) {
      try {
        const formData = new FormData();
        formData.append("cover", cover.raw, volume.urlCover ?? cover.raw.name);

        const resultado = await fetch("http://localhost:3010/volumes", {
          method: "POST",
          mode: "cors",
          body: formData,
        });

        const data = await resultado.json();

        if (resultado.status === 200 && data.status) {
          const newEntry: NewVolume = {
            seriesId: volume.seriesId,
            number: volume.number,
            ...(volume.title && { title: volume.title }),
            ...(volume.synopsis && { sinopsis: volume.synopsis }),
            ...(volume.urlCover && { urlcover: `/volumes/${volume.urlCover}` }),
          };
          create({
            variables: newEntry,
          });
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  const checkExtension = (fileName: string, newName: string) => {
    const [, extension] = fileName.split(".");
    if (!extension) return false;
    // dot included
    return (
      fileName.slice(-extension.length - 1) ===
      newName.slice(-extension.length - 1)
    );
  };

  return (
    <form onSubmit={onSubmit} className="flex-row gap-1 add-volume-form">
      <ImageInput setImage={setCover} />

      {loading && (
        <div className="loading-box">
          <p>Creando...</p>
        </div>
      )}

      <div className="flex-column gap-1">
        <div className="flex-row gap-1">
          <input
            type="number"
            name="new-vol-number"
            id="new-vol-number"
            value={volume.number}
            onChange={({ target }) =>
              setVolume((prev) => ({ ...prev, number: Number(target.value) }))
            }
            step={1}
            min={1}
            max={999}
          />
          <input
            type="text"
            name="new-vol-title"
            id="new-vol-title"
            placeholder="Title"
            value={volume.title}
            onChange={({ target }) =>
              setVolume((prev) => ({ ...prev, title: target.value }))
            }
            style={{ flexGrow: 1 }}
          />
        </div>

        <input
          type="text"
          name="new-vol-urlcover"
          id="new-vol-urlcover"
          placeholder="Url cover"
          // pattern="\d{1,3}"
          value={volume.urlCover}
          onChange={({ target }) =>
            setVolume((prev) => ({ ...prev, urlcover: target.value }))
          }
        />

        <textarea
          name="new-vol-sinopsis"
          id="new-vol-sinopsis"
          placeholder="Sinopsis..."
          rows={10}
          cols={10}
          value={volume.synopsis}
          onChange={({ target }) =>
            setVolume((prev) => ({ ...prev, sinopsis: target.value }))
          }
        />

        {cover && <p>{cover.name}</p>}

        <button
          type="submit"
          disabled={
            !cover ||
            !volume.urlCover ||
            !checkExtension(cover.name, volume.urlCover)
          }
        >
          Agregar Volumen
        </button>
      </div>
    </form>
  );
};

export default AddVolumeForm;
