import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { PostsService } from './posts.service';

import { Post as PostEntity } from './entities/post.entity';
import { CreatePostDto } from './ dto/createPost.dto';
import { updatePostDto } from './ dto/updatePost.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  //  GET ALL
  @Get()
  async findAll() {
    return this.postService.findAll();
  }

  // GET ONE
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PostEntity> {
    return this.postService.findOne(id);
  }

  // CREATE
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createPostData: CreatePostDto): Promise<PostEntity> {
    return this.postService.create(createPostData);
  }

  // update

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: updatePostDto,
  ): Promise<PostEntity> {
    return this.postService.update(id, dto);
  }

  // delete
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.postService.delete(id);
  }

  // remove All
  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeAll(): Promise<void> {
    return this.postService.removeAll();
  }
}

// old verson

// import {
//   Put,
//   Controller,
//   Query,
//   Get,
//   Param,
//   ParseIntPipe,
//   HttpCode,
//   HttpStatus,
//   Body,
//   Post,
//   Delete,
// } from '@nestjs/common';
// import { PostsService } from './posts.service';
// import type { Post as PostInterface } from './interfaces/post.interface';
// import { CreatePostDto } from './ dto/createPost.dto';
// import { updatePostDto } from './ dto/updatePost.dto';
// import { PostExitsPipe } from './pipes/postExist.pipe';

// @Controller('posts')
// export class PostsController {
//   constructor(private readonly postService: PostsService) {}

//   @Get()
//   findAll(@Query('search') search?: string): PostInterface[] {
//     const extractAllPosts = this.postService.findAll();

//     if (search) {
//       return extractAllPosts.filter((singlePost) =>
//         singlePost.title.toLowerCase().includes(search.toLowerCase()),
//       );
//     }

//     return extractAllPosts;
//   }

//   @Get(':id')
//   findOne(@Param('id', ParseIntPipe, PostExitsPipe) id: number): PostInterface {
//     return this.postService.findOne(id);
//   }

//   @Post()
//   @HttpCode(HttpStatus.CREATED)
//   create(
//     // @Body() createPostData: Omit<PostInterface, 'id' | 'createdAt'>,
//     @Body() createPostData: CreatePostDto,
//   ): PostInterface {
//     return this.postService.create(createPostData);
//   }

//   @Put(':id')
//   update(
//     @Param('id', ParseIntPipe) id: number,
//     // @Body() updatePostData: Partial<Omit<PostInterface, 'id' | 'createdAt'>>,
//     @Body() updatePostData: updatePostDto,
//   ): PostInterface {
//     return this.postService.update(id, updatePostData);
//   }

//   @Delete(':id')
//   @HttpCode(HttpStatus.NO_CONTENT)
//   remove(@Param('id', ParseIntPipe) id: number): void {
//     this.postService.remove(id);
//   }
// }
