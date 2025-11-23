import { MongoPolygonService } from './mongo/mongo-polygon.service';

export const DATA_LAYER_INJECT_TOKEN = 'DATA_LAYER_INJECT_TOKEN';
export const DATE_LAYER_PROVIDER = {
  provide: DATA_LAYER_INJECT_TOKEN,
  useClass: MongoPolygonService,
};
