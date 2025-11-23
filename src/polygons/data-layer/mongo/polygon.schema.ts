import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IPolygon } from '../../models/polygon';

@Schema({ timestamps: true, _id: true })
export class PolygonSchema implements IPolygon {
  _id?: string;
  @Prop({ type: String, required: true }) name: string;
  @Prop({ type: [[Number]], required: true }) points: number[][];

  @Prop({ type: String, required: false })
  bgAsBase64?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const POLYGON_COLLECTION_NAME: string = 'Polygons';

export const polygonMongoSchema =
  SchemaFactory.createForClass<PolygonSchema>(PolygonSchema);
export const PolygonsCollection = {
  name: POLYGON_COLLECTION_NAME,
  schema: polygonMongoSchema,
};
