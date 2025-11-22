import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PolygonsModule } from './polygons/polygons.module';

@Module({
  imports: [
    PolygonsModule,
    MongooseModule.forRoot(
      '',
    ),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
