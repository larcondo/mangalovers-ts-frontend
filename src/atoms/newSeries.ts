import { atom, selector } from "recoil";
import { NewSeries } from "@/types";

export const initialNewSeries: NewSeries = {
  name: "",
  publisherId: "",
  printFormatId: "",
  writerId: "",
  illustratorId: "",
  isSingleVolume: false,
};

export const newSeriesAtom = atom<NewSeries>({
  key: "newSeriesAtom",
  default: initialNewSeries,
});

export const newSeriesValidState = selector({
  key: "newSeriesValidState",
  get: ({ get }) => {
    const current = get(newSeriesAtom);

    const isValid =
      current.name &&
      current.publisherId &&
      current.printFormatId &&
      current.illustratorId &&
      current.writerId;

    return isValid;
  },
});
