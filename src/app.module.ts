import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PolygonsModule } from './polygons/polygons.module';

@Module({
  imports: [
    PolygonsModule,
    MongooseModule.forRoot(
      'mongodb://localhost:27017/notraffic',
    ),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
