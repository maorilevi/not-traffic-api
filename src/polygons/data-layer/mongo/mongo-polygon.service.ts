import { IPolygon } from '../../models/polygon';
import { IDataLayer } from '../i-data-layer';
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { POLYGON_COLLECTION_NAME, PolygonSchema } from './polygon.schema';
import { Model } from 'mongoose';

@Injectable()
export class MongoPolygonService implements IDataLayer {
  private readonly logger: Logger = new Logger(MongoPolygonService.name);

  constructor(
    @InjectModel(POLYGON_COLLECTION_NAME)
    private readonly model: Model<PolygonSchema>,
  ) {}

  public async getAll(): Promise<IPolygon[]> {
    try {
      const polygons: IPolygon[] = await this.model.find().exec();
      if (!polygons?.length) return [];
      return polygons;
    } catch (e) {
      throw this.throwError('error in get all polygons', e);
    }
  }

  public async create(polygon: IPolygon): Promise<IPolygon> {
    try {
      const newPolygon = new this.model(polygon);
      await newPolygon.save();
      return polygon;
    } catch (e) {
      throw this.throwError(
        `Error when trying to create a new polygon, polygon data: ${JSON.stringify(polygon)}`,
        e,
      );
    }
  }

  public async delete(id: string): Promise<void> {
    try {
      await this.model.findByIdAndDelete({ _id: id });
      return;
    } catch (e) {
      throw this.throwError(
        `Error when trying to delete polygon with id: ${id}`,
        e,
      );
    }
  }

  public async update(polygon: IPolygon): Promise<IPolygon> {
    try {
      const updatedPolygon = await this.model.findByIdAndUpdate(
        polygon._id,
        polygon,
      );
      if (!updatedPolygon) {
        throw new Error(`Polygon not found`);
      }
      return updatedPolygon;
    } catch (e) {
      throw this.throwError(
        `Error when trying to update polygon, updated data: ${JSON.stringify(polygon)}`,
        e,
      );
    }
  }

  private throwError(errorMsg, e): Error {
    this.logger.error(`${errorMsg}`, e);
    return new Error(String(e));
  }
}
