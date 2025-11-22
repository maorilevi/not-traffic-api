export interface IPolygon {
  _id?: string;
  name: string;
  points: number[][];
  bgAsBase64?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
