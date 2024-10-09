export interface Author {
  writer?: string;
  illustrator: string;
}

export interface Series {
  id: string;
  name: string;
  publisher: string;
  author: Author;
  format: string;
  urlcover?: string;
  singleVolume: boolean;
  volumeQty: number;
}

export interface NewSeries {
  name: string;
  publisher: string;
  writer: string;
  illustrator: string;
  format: string;
  urlcover?: string;
  singleVolume: boolean;
  volumeQty: number;
}

export interface Volume {
  id: string;
  number: number;
  title?: string;
  sinopsis?: string;
  urlcover?: string;
  seriesId: string;
}

export interface VolumeSimple {
  id: string;
  number: number;
  title?: string;
  series: Series;
}