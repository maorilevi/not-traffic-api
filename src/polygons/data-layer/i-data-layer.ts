import { IPolygon } from '../models/polygon';

export interface IDataLayer {
  getAll(): Promise<IPolygon[]>;
  create(polygon: IPolygon): Promise<IPolygon>;
  delete(id: string): Promise<void>;
  update(polygon: IPolygon): Promise<IPolygon>;
}
