import "./index.css";
import { NewSeries } from "@/types";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { ADD_SERIE } from "@graphql/mutations";
import { AddSerieResponse } from "@graphql/types";

import PageContainer from "@components/PageContainer";

const initialNewSerie: NewSeries = {
  name: "",
  publisherId: "",
  printFormatId: "",
  writerId: "",
  illustratorId: "",
  urlCover: "",
  isSingleVolume: false,
};

interface SeriesTemp {
  id: string;
  name: string;
  format: string;
  publisher: string;
}

const AddSeriePage = () => {
  const [newSerie, setNewSerie] = useState<NewSeries>(initialNewSerie);
  const [added, setAdded] = useState<SeriesTemp[]>([]);

  const [add, result] = useMutation<AddSerieResponse>(ADD_SERIE, {
    variables: newSerie,
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setAdded([...added, data.addSerie]);
      // console.log(data);
      setNewSerie(initialNewSerie);
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // console.log("onsubmit");
    add();
  };

  return (
    <PageContainer>
      <h1>AddSeriePage Page</h1>
      <form
        onSubmit={onSubmit}
        className="flex-column max-w-500 m0-auto form-add-serie"
        style={{ gap: "1em" }}
      >
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Nombre"
          value={newSerie.name}
          onChange={(e) =>
            setNewSerie((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          type="text"
          name="publisher"
          id="publisher"
          placeholder="Editorial"
          value={newSerie.publisher}
          onChange={({ target }) =>
            setNewSerie((prev) => ({ ...prev, publisher: target.value }))
          }
        />
        <input
          type="text"
          name="format"
          id="format"
          placeholder="Formato"
          value={newSerie.format}
          onChange={({ target }) =>
            setNewSerie((prev) => ({ ...prev, format: target.value }))
          }
        />
        <input
          type="text"
          name="writer"
          id="writer"
          placeholder="Guion"
          value={newSerie.writer}
          onChange={({ target }) =>
            setNewSerie((prev) => ({ ...prev, writer: target.value }))
          }
        />
        <input
          type="text"
          name="illustrator"
          id="illustrator"
          placeholder="Dibujo"
          value={newSerie.illustrator}
          onChange={({ target }) =>
            setNewSerie((prev) => ({ ...prev, illustrator: target.value }))
          }
        />
        <input
          type="text"
          name="urlcover"
          id="urlcover"
          placeholder="Url cover"
          value={newSerie.urlcover}
          onChange={({ target }) =>
            setNewSerie((prev) => ({ ...prev, urlcover: target.value }))
          }
        />
        <input
          type="number"
          name="volQty"
          id="volQty"
          min={1}
          disabled={newSerie.singleVolume}
          value={newSerie.volumeQty}
          onChange={({ target }) =>
            setNewSerie((prev) => ({
              ...prev,
              volumeQty: Number(target.value),
              singleVolume: Number(target.value) === 1,
            }))
          }
        />
        <button type="submit">Agregar</button>
      </form>
      {result.loading && <p>Cargando...</p>}
      <div>
        {added.map((s) => {
          return (
            <p key={s.id}>
              {s.name} | {s.publisher} | {s.format}
            </p>
          );
        })}
      </div>
    </PageContainer>
  );
};

export default AddSeriePage;
