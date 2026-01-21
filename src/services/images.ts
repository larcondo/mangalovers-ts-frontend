const IMAGE_SERVER_URL = "http://localhost:3010";

interface UploadResponse {
  fileInfo: File;
  urlcover: string;
  status: boolean;
}

// Sube una imagen de portada de una Serie al servidor de imágenes
const uploadSeriesCover = async (body: FormData) => {
  const url = `${IMAGE_SERVER_URL}/series`;

  const response = await fetch(url, {
    method: "POST",
    mode: "cors",
    body: body,
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const data: UploadResponse = await response.json();
  return data;
};

// Sube una imagen de portada de un Volumen al servidor de imágenes
const uploadVolumeCover = async (body: FormData) => {
  const url = `${IMAGE_SERVER_URL}/volumes`;

  const response = await fetch(url, {
    method: "POST",
    mode: "cors",
    body: body,
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const data: UploadResponse = await response.json();
  return data;
};

export default {
  uploadSeriesCover,
  uploadVolumeCover,
};
