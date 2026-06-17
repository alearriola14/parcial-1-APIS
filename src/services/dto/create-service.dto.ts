import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Diseño' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Incluye 3 propuestas de logo en alta resolución' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 150 })
  @IsNumber()
  @Min(0)
  price: number;
}
