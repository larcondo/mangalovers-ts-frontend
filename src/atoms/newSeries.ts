import { atom } from "recoil";
import { NewSeries } from "@/types";

export const newSeriesAtom = atom<NewSeries>({
  key: "newSeriesAtom",
  default: {
    name: "",
    publisherId: "",
    printFormatId: "",
    writerId: "",
    illustratorId: "",
  },
});
