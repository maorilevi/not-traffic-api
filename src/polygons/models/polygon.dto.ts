import { ApiProperty } from '@nestjs/swagger';

export class PolygonDTO {
  @ApiProperty({
    type: String,
    required: false,
    example: 1,
  })
  id?: string;

  @ApiProperty({
    type: String,
    required: true,
    example: 'P1',
  })
  name: string;

  @ApiProperty({
    description: 'Array of [x, y] points',
    type: Array,
    example: [
      [12.3, 12.0],
      [16.3, 12.0],
      [16.3, 8.0],
      [12.3, 8.0],
    ],
  })
  points: number[][];

  @ApiProperty({
    type: String,
    required: false,
    example:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mP8//8/AwAI/wH+9Q4AAAAASUVORK5CYII=',
  })
  bgAsBase64?: string;
}
