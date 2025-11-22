import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  InternalServerErrorException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { ILogicLayer } from './logic-layer/i-logic-layer';
import { LOGIC_LAYER_INJECTOR_TOKEN } from './logic-layer/logic-layer.provider';
import { PolygonDTO } from './models/polygon.dto';

@ApiTags('polygons')
@Controller('polygons')
export class PolygonsController {
  constructor(
    @Inject(LOGIC_LAYER_INJECTOR_TOKEN)
    private readonly logicService: ILogicLayer,
  ) {}

  @Get()
  async getAll(): Promise<PolygonDTO[]> {
    try {
      const polygons: PolygonDTO[] = await this.logicService.getAll();
      return polygons;
    } catch {
      throw new InternalServerErrorException('Failed to fetch polygons');
    }
  }

  @Post()
  async create(@Body() polygon: PolygonDTO): Promise<PolygonDTO> {
    try {
      const createdPolygon: PolygonDTO =
        await this.logicService.create(polygon);
      return createdPolygon;
    } catch {
      throw new InternalServerErrorException(
        `Failed to create polygon with data: ${JSON.stringify(polygon)}`,
      );
    }
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() polygon: PolygonDTO,
  ): Promise<PolygonDTO> {
    try {
      const updatedPolygon: PolygonDTO =
        await this.logicService.update(polygon);
      return updatedPolygon;
    } catch {
      throw new InternalServerErrorException(
        `Failed to update polygon with data: ${JSON.stringify(polygon)}`,
      );
    }
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    try {
      await this.logicService.delete(id);
    } catch {
      throw new InternalServerErrorException(
        `Failed to delete polygon with id: ${id}`,
      );
    }
  }
}
