import { atom, selector } from "recoil";
import { NewVolume } from "@/types";

const initialNewVolume: NewVolume = {
  seriesId: "",
  number: 1,
  title: "",
  synopsis: "",
  publicationDate: new Date(),
};

export const newVolumeAtom = atom<NewVolume>({
  key: "newVolumeAtom",
  default: initialNewVolume,
});

export const newVolumeValidState = selector({
  key: "newVolumeValidState",
  get: ({ get }) => {
    const current = get(newVolumeAtom);

    const isValid =
      current.number > 0 &&
      current.publicationDate &&
      !isNaN(current.publicationDate.valueOf());
    return isValid;
  },
});
