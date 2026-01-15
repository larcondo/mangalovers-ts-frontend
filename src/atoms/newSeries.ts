import { atom } from "recoil";
import { NewSeries } from "@/types";

export const initialNewSeries: NewSeries = {
  name: "",
  publisherId: "",
  printFormatId: "",
  writerId: "",
  illustratorId: "",
};

export const newSeriesAtom = atom<NewSeries>({
  key: "newSeriesAtom",
  default: initialNewSeries,
});
