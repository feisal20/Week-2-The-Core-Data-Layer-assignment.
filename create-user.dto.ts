import {
  IsArray, IsEmail, IsOptional, IsString, MaxLength, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class CreateUserProfileDto {
  @IsOptional() @IsString() @MaxLength(80)
  firstName?: string;

  @IsOptional() @IsString() @MaxLength(80)
  lastName?: string;

  @IsOptional() @IsString() @MaxLength(500)
  bio?: string;

  @IsOptional() @IsString() @MaxLength(120)
  location?: string;

  @IsOptional() @IsString() @MaxLength(500)
  avatarUrl?: string;
}

export class CreateUserDto {
  @IsString() @MaxLength(120)
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateUserProfileDto)
  profile?: CreateUserProfileDto;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skills?: string[];
}
