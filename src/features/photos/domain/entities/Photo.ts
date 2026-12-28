export interface PhotoSpec {
  height: number;
  width: number;
  url: string;
}

export interface Photo {
  id: string;
  h: PhotoSpec;
  l: PhotoSpec;
  c: PhotoSpec;
}

