import { Module } from '@nestjs/common';
import { DATE_LAYER_PROVIDER } from './data-layer/data-layer.provider';
import { PolygonsCollection } from './data-layer/mongo/polygon.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { PolygonMapper } from './logic-layer/polygon.mapper';
import { LOGIC_LAYER_PROVIDER } from './logic-layer/logic-layer.provider';
import { PolygonsController } from './polygons.controller';

@Module({
  imports: [MongooseModule.forFeature([PolygonsCollection])],
  providers: [DATE_LAYER_PROVIDER, LOGIC_LAYER_PROVIDER, PolygonMapper],
  controllers: [PolygonsController],
})
export class PolygonsModule {}
