import { LogicLayerService } from './logic-layer.service';

export const LOGIC_LAYER_INJECTOR_TOKEN = 'LOGIC_LAYER_INJECTOR_TOKEN';

export const LOGIC_LAYER_PROVIDER = {
  provide: LOGIC_LAYER_INJECTOR_TOKEN,
  useClass: LogicLayerService,
};
