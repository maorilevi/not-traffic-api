import { IPolygon } from '../models/polygon';
import { PolygonDTO } from '../models/polygon.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PolygonMapper {
  toDTO(polygon: IPolygon): PolygonDTO {
    return {
      id: polygon?._id,
      name: polygon.name,
      points: polygon.points,
      bgAsBase64: polygon.bgAsBase64,
    };
  }
  fromDTO(dto: PolygonDTO): IPolygon {
    return {
      _id: dto?.id,
      name: dto?.name,
      points: dto?.points,
      bgAsBase64: dto?.bgAsBase64,
    };
  }
}
