import "./index.css";
import { useState } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import {
  newSeriesAtom,
  initialNewSeries,
  newSeriesValidState,
} from "@atoms/newSeries";
import { ADD_SERIE } from "@graphql/mutations";
import { useMutation } from "@apollo/client";
import imagesService from "@services/images";

import PageContainer from "@components/PageContainer";
import TextInput from "@components/TextInput";
import Switch from "@components/Switch";
import SuccessPopup from "@components/SuccessPopup";
import ImageInput from "@components/ImageInput";

import SearchPublisher from "./SearchPublisher";
import SearchWriter from "./SearchWriter";
import SearchIlustrator from "./SearchIlustrator";
import SearchPrintFormat from "./SearchPrintFormat";
import { AddSerieResponse } from "@graphql/types";
import { LoadedImage } from "@/types";

const AddSeriePage = () => {
  const [searchPublisher, setSearchPublisher] = useState("");
  const [searchWriter, setSearchWriter] = useState("");
  const [searchIllustrator, setSearchIllustrator] = useState("");
  const [searchPrintFormat, setSearchPrintFormat] = useState("");
  const [cover, setCover] = useState<LoadedImage | undefined>();
  const [successMsg, setSuccessMsg] = useState("");
  const [newSeries, setNewSeries] = useRecoilState(newSeriesAtom);
  const isValid = useRecoilValue(newSeriesValidState);

  const resetFields = () => {
    // Reset fields
    setSearchPublisher("");
    setSearchWriter("");
    setSearchIllustrator("");
    setSearchPrintFormat("");
    setNewSeries(initialNewSeries);
  };

  const [addSerie] = useMutation<AddSerieResponse>(ADD_SERIE, {
    onError: (err) => console.log(err),
    onCompleted: ({ addSerie }) => {
      console.log("Agregado:", addSerie);
      setSuccessMsg(`'${addSerie.name}' se agregó correctamente!`);
      setCover(undefined);
      resetFields();
    },
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let urlCover: string | undefined;
    if (cover) {
      const ext = cover.name.split(".").pop();
      // Armo el nombre de la url cover automaticamente
      const basename = e.target.value.toLowerCase().replace(/ /g, "-");
      urlCover = `/series/${basename}.${ext}`;
    }
    setNewSeries((prev) => ({ ...prev, name: e.target.value, urlCover }));
  };

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewSeries((prev) => ({ ...prev, isSingleVolume: e.target.checked }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cover) return;

    try {
      const formData = new FormData();

      formData.append("cover", cover.raw, newSeries.urlCover);

      const imageData = await imagesService.uploadSeriesCover(formData);

      console.log(cover.name);
      console.log(newSeries);

      if (imageData.status) {
        // Agrego la serie con la 'mutation'
        addSerie({
          variables: newSeries,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <PageContainer>
      <h1>Crear nueva Serie</h1>
      <div className="new-series-container">
        <ImageInput setImage={setCover} />
        <form onSubmit={onSubmit} className="form-new-series">
          <div className="input-container">
            <TextInput
              id="series-name"
              label="Nombre"
              value={newSeries.name}
              onChange={handleNameChange}
            />

            <div className="switch-container">
              <span>Tomo único</span>
              <Switch
                id="single-volume"
                isChecked={newSeries.isSingleVolume}
                onChange={handleCheck}
              />
            </div>

            <SearchPublisher
              searchValue={searchPublisher}
              setSearchValue={setSearchPublisher}
            />
            <SearchPrintFormat
              searchValue={searchPrintFormat}
              setSearchValue={setSearchPrintFormat}
            />
            <SearchWriter
              searchValue={searchWriter}
              setSearchValue={setSearchWriter}
            />
            <SearchIlustrator
              searchValue={searchIllustrator}
              setSearchValue={setSearchIllustrator}
            />
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={!isValid || !cover?.name}
          >
            Agregar
          </button>
        </form>
      </div>

      <SuccessPopup message={successMsg} onClose={() => setSuccessMsg("")} />
    </PageContainer>
  );
};

export default AddSeriePage;
