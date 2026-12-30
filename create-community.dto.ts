import { IsMongoId, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @MaxLength(120)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  // Week 2: acting user is supplied in the request body.
  @IsMongoId()
  createdBy: string;
}
