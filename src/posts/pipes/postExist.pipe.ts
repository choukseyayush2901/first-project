import { Injectable, PipeTransform } from '@nestjs/common';
import { PostsService } from '../posts.service';

@Injectable()
export class PostExitsPipe implements PipeTransform {
  constructor(private readonly postService: PostsService) {}
  transform(value: number) {
    const post = this.postService.findOne(value);

    if (!post) {
      throw new Error(`post with Id ${value} not found`);
    }
    return value;
  }
}
