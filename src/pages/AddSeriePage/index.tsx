import "./index.css";
import { useRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";
import { ADD_SERIE } from "@graphql/mutations";
import { useMutation } from "@apollo/client";

import PageContainer from "@components/PageContainer";
import TextInput from "@components/TextInput";
import Switch from "@components/Switch";

import SearchPublisher from "./SearchPublisher";
import SearchWriter from "./SearchWriter";
import SearchIlustrator from "./SearchIlustrator";
import SearchPrintFormat from "./SearchPrintFormat";
import { Series } from "@/types";

interface AddSerieResponse {
  addSerie: Series;
}

const AddSeriePage = () => {
  const [newSeries, setNewSeries] = useRecoilState(newSeriesAtom);
  const [addSerie] = useMutation<AddSerieResponse>(ADD_SERIE, {
    onError: (err) => console.log(err),
    onCompleted: ({ addSerie }) => {
      console.log("Agregado:", addSerie);
    },
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Armo el nombre de la url cover automaticamente
    const urlCover =
      "/series/" + e.target.value.toLowerCase().replace(/ /g, "-") + ".jpg";
    setNewSeries((prev) => ({ ...prev, name: e.target.value, urlCover }));
  };

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewSeries((prev) => ({ ...prev, isSingleVolume: e.target.checked }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(newSeries);
    addSerie({
      variables: newSeries,
    });
  };

  return (
    <PageContainer>
      <h1>Crear nueva Serie</h1>
      <form onSubmit={onSubmit} className="form-new-series">
        <div className="input-container">
          <TextInput
            id="series-name"
            label="Nombre"
            defaultValue={newSeries.name}
            onChange={handleNameChange}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: "2ch",
            }}
          >
            Tomo único <Switch id="single-volume" onChange={handleCheck} />
          </div>
          <SearchPublisher />
          <SearchPrintFormat />
          <SearchWriter />
          <SearchIlustrator />
        </div>

        <button type="submit" className="submit-button">
          Agregar
        </button>
      </form>
    </PageContainer>
  );
};

export default AddSeriePage;
