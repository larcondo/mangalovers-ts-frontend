import "./index.css";
import { useRecoilState, useRecoilValue } from "recoil";
import { newVolumeAtom, newVolumeValidState } from "@atoms/newVolume";
import { useMutation } from "@apollo/client";
import { useState } from "react";
import { ADD_VOLUME } from "@graphql/mutations";
import { Volume, LoadedImage } from "@/types";
import imagesService from "@services/images";

import PageContainer from "@components/PageContainer";
import TextInput from "@components/TextInput";
import NumberInput from "@components/NumberInput";
import DateTextInput from "@components/DateTextInput";
import TextAreaInput from "@components/TextAreaInput";
import ImageInput from "@components/ImageInput";

import SearchSeries from "./SearchSeries";

// Valida si la string es un numero entero positivo
function isValidInteger(str: string) {
  const n = Math.floor(Number(str));
  return n !== Infinity && String(n) === str && n > 0;
}

function isValidDate(d: string) {
  const [dd, mm, yy] = d.split("/");

  if (dd && mm && yy) {
    const fechaStr = `${yy}-${mm}-${dd}`;
    const fecha = new Date(Number(yy), Number(mm) - 1, Number(dd));
    return fechaStr === fecha.toISOString().split("T")[0];
  } else {
    return false;
  }
}

interface AddVolumeResponse {
  addVolume: Volume;
}

const AddVolumePage = () => {
  const [newVolume, setNewVolume] = useRecoilState(newVolumeAtom);
  const isValid = useRecoilValue(newVolumeValidState);
  const [searchSeries, setSearchSeries] = useState("");
  const [volNumber, setVolNumber] = useState(newVolume.number.toString());
  const [volPubDate, setVolPubDate] = useState("");
  const [cover, setCover] = useState<LoadedImage | undefined>();

  const [addVolume] = useMutation<AddVolumeResponse>(ADD_VOLUME, {
    onError: (err) => console.log(err),
    onCompleted: ({ addVolume }) => {
      console.log(addVolume);
      setCover(undefined);
      resetFields();
    },
  });

  const resetFields = () => {
    setSearchSeries("");
    setVolNumber("1");
    setVolPubDate("");
    setNewVolume((prev) => ({
      ...prev,
      title: "",
      synopsis: "",
      urlCover: "",
    }));
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewVolume((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolNumber(e.target.value);
    // console.log(isValidInteger(e.target.value) ? "Valido" : "INValido");
    if (isValidInteger(e.target.value)) {
      setNewVolume((prev) => ({ ...prev, number: Number(e.target.value) }));
    }
  };

  const handlePubDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolPubDate(e.target.value);

    if (isValidDate(e.target.value)) {
      // const pubDate = new Date(`${yy}-${mm}-${dd}`);
      const [dd, mm, yy] = e.target.value.split("/");
      const pubDate = new Date(Number(yy), Number(mm) - 1, Number(dd));
      setNewVolume((prev) => ({ ...prev, publicationDate: pubDate }));
    } else {
      setNewVolume((prev) => ({ ...prev, publicationDate: undefined }));
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(newVolume);

    if (!cover) return;

    try {
      const ext = cover.name.split(".").pop();
      const filename =
        searchSeries.toLowerCase().replace(/ /g, "-") +
        newVolume.number.toString().padStart(3, "0") +
        `.${ext}`;

      const formData = new FormData();

      formData.append("cover", cover.raw, filename);

      const imageData = await imagesService.uploadVolumeCover(formData);

      if (imageData.status) {
        addVolume({
          variables: {
            ...newVolume,
            urlCover: "/volumes/" + filename,
          },
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <PageContainer>
      <h1>Agregar nuevo Volumen</h1>
      <div className="new-volume-container">
        <form onSubmit={onSubmit} className="form-new-volume">
          <div className="input-container">
            <ImageInput setImage={setCover} />

            <SearchSeries
              searchValue={searchSeries}
              setSearchValue={setSearchSeries}
            />

            <TextInput
              id="volume-title"
              label="Título"
              value={newVolume.title ?? ""}
              onChange={handleTitleChange}
            />

            <NumberInput
              id="volume-number"
              label="Número"
              value={volNumber}
              onChange={handleNumberChange}
            />

            <DateTextInput
              id="volume-publication-date"
              label="Fecha de Publicación"
              placeholder="dd/mm/yyyy"
              value={volPubDate}
              onChange={handlePubDateChange}
            />

            <TextAreaInput
              id="volume-synopsis"
              label="Sinopsis"
              value={newVolume.synopsis ?? ""}
              onChange={(e) =>
                setNewVolume((prev) => ({ ...prev, synopsis: e.target.value }))
              }
            />
          </div>

          <button type="submit" className="submit-button" disabled={!isValid}>
            Agregar
          </button>
        </form>
      </div>
    </PageContainer>
  );
};

export default AddVolumePage;
