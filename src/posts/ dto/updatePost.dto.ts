import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class updatePostDto {
  @IsOptional()
  @IsNotEmpty({ message: 'TItle is required' })
  @IsString({ message: 'title must be string' })
  @MinLength(3, { message: 'title must be minimum 3 characters' })
  @MaxLength(25, { message: 'title can be of maximum 25 characters' })
  title!: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Content is required' })
  @IsString({ message: 'Content must be string' })
  @MinLength(10, { message: 'Content must be minimum 10 characters' })
  @MaxLength(250, { message: 'Content can be of maximum 250 characters' })
  content!: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Author Name is required' })
  @IsString({ message: 'Author Name must be string' })
  @MaxLength(25, { message: 'Author Name can be of maximum 25 characters' })
  authorName!: string;
}
