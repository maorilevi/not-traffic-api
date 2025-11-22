import { PolygonDTO } from '../models/polygon.dto';
import { ILogicLayer } from './i-logic-layer';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { DATA_LAYER_INJECT_TOKEN } from '../data-layer/data-layer.provider';
import type { IDataLayer } from '../data-layer/i-data-layer';
import { PolygonMapper } from './polygon.mapper';

@Injectable()
export class LogicLayerService implements ILogicLayer {
  private readonly logger: Logger = new Logger(LogicLayerService.name);

  constructor(
    @Inject(DATA_LAYER_INJECT_TOKEN) private readonly dataService: IDataLayer,
    private readonly mapper: PolygonMapper,
  ) {}
  public async getAll(): Promise<PolygonDTO[]> {
    try {
      const polygons = await this.dataService.getAll();
      if (!polygons?.length) return [];
      return polygons.map((poly) => this.mapper.toDTO(poly));
    } catch (e) {
      throw this.throwError(`Error when trying to get all polygons`, e);
    }
  }
  public async create(polygonDTO: PolygonDTO): Promise<PolygonDTO> {
    try {
      const polygon = this.mapper.fromDTO(polygonDTO);
      const createdPolygon = await this.dataService.create(polygon);
      return this.mapper.toDTO(createdPolygon);
    } catch (e) {
      throw this.throwError(`Error when trying to create a new polygon`, e);
    }
  }
  public async delete(id: string): Promise<void> {
    try {
      await this.dataService.delete(id);
    } catch (e) {
      throw this.throwError(
        `Error when trying to delete polygon with id: ${id}`,
        e,
      );
    }
  }
  public async update(polygonDTO: PolygonDTO): Promise<PolygonDTO> {
    try {
      const polygon = this.mapper.fromDTO(polygonDTO);
      const updatedPolygon = await this.dataService.update(polygon);
      return this.mapper.toDTO(updatedPolygon);
    } catch (e) {
      throw this.throwError(
        `Error when trying to update polygon with id: ${polygonDTO.id}`,
        e,
      );
    }
  }

  private throwError(errorMsg, e): Error {
    this.logger.error(`${errorMsg}`, e);
    return new Error(String(e));
  }
}
