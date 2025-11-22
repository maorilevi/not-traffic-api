import { PolygonDTO } from '../models/polygon.dto';

export interface ILogicLayer {
  getAll(): Promise<PolygonDTO[]>;
  create(polygonDTO: PolygonDTO): Promise<PolygonDTO>;
  delete(id: string): Promise<void>;
  update(polygonDTO: PolygonDTO): Promise<PolygonDTO>;
}
