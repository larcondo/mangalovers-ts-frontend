import style from "./index.module.css";
import { useState } from "react";
import { LoadedImage } from "@/types";

interface ImageInputProps {
  setImage?: React.Dispatch<React.SetStateAction<LoadedImage | undefined>>;
}

const ImageInput = ({ setImage = undefined }: ImageInputProps) => {
  const [img, setImg] = useState<LoadedImage>();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const { files } = e.target;

    if (files && files.length) {
      setImg({
        preview: URL.createObjectURL(files[0]),
        raw: files[0],
        name: files[0].name,
      });

      setImage &&
        setImage({
          preview: URL.createObjectURL(files[0]),
          raw: files[0],
          name: files[0].name,
        });
    } else {
      setImg(undefined);
    }
  };

  const getFileSize = (size: number) => {
    if (size < 1024) return `${size} bytes`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  };

  return (
    <div className={`${style.imageInputForm} flex-column`}>
      {!img ? (
        <div
          className={`${style.imagePlaceholderRectangle} flex-column justify-center align-center`}
        >
          <label htmlFor="cover" className={style.labelImageUploader}>
            Subir una imagen...
          </label>
          <input
            type="file"
            name="cover"
            id="cover"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <>
          {img.preview && (
            <img src={img.preview} alt="Cover" className={style.cover} />
          )}
          <div
            className={`${style.imagePlaceholderRectangle} ${style.change} flex-column justify-center align-center`}
          >
            <label htmlFor="cover2" className={style.labelImageUploader}>
              Cambiar imagen...
            </label>
            <input
              type="file"
              name="cover2"
              id="cover2"
              onChange={handleFileChange}
            />
          </div>
          {img.name && (
            <p className={style.imageName}>
              <b>Name:</b> {img.name}
            </p>
          )}
          {img.raw && (
            <p className={style.imageSize}>
              <b>Size:</b> {getFileSize(img.raw.size)}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default ImageInput;
