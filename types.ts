export interface Chapter {
  id: string;
  number: number;
  displayNumber?: string;
  title: string;
  releaseDate: string;
  pages: string[];
  pagesEs?: string[];
  pagesFr?: string[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  grade: string;
}


export interface SEOMeta {
  title: string;
  description: string;
  schema?: object;
}