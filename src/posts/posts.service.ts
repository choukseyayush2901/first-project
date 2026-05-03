import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepo: Repository<Post>,
  ) {}

  // cerate post
  create(data: Partial<Post>) {
    const post = this.postRepo.create(data);
    return this.postRepo.save(post);
  }

  //findAll

  findAll() {
    return this.postRepo.find();
  }

  // find one

  async findOne(id: number) {
    const post = await this.postRepo.findOneBy({ id });

    if (!post) {
      throw new NotFoundException(`post with this Id ${id} not found`);
    }
    return post;
  }

  // update post

  async update(id: number, data: Partial<Post>) {
    await this.postRepo.update(id, data);
    return this.findOne(id);
  }

  // delete post
  async delete(id: number) {
    await this.postRepo.delete(id);
  }

  // removeAll
  async removeAll(): Promise<void> {
    await this.postRepo.clear();
  }
}

// import { Injectable, NotFoundException } from '@nestjs/common';
// import { Post } from './interfaces/post.interface';

// @Injectable()
// export class PostsService {
//   private posts: Post[] = [
//     {
//       id: 1,
//       title: `first`,
//       content: `first post content`,
//       authorName: `ayushJi`,
//       createdAt: new Date(),
//     },
//     {
//       id: 2,
//       title: `second`,
//       content: `second post content`,
//       authorName: `arjun`,
//       createdAt: new Date(),
//     },
//     {
//       id: 3,
//       title: `third`,
//       content: `third post content`,
//       authorName: `modi`,
//       createdAt: new Date(),
//     },
//     {
//       id: 4,
//       title: `forth`,
//       content: `forth post content`,
//       authorName: `putin`,
//       createdAt: new Date(),
//     },
//   ];

//   findAll(): Post[] {
//     return this.posts;
//   }

//   findOne(id: number) {
//     const data = this.findAll().find((val) => val.id === id);
//     if (!data) {
//       throw new NotFoundException(`Post with id ${id} not found try again...`);
//     }
//     return data;
//   }

//   // next id function
//   private getNextId(): number {
//     return this.posts.length ? Math.max(...this.posts.map((p) => p.id)) + 1 : 1;
//   }

//   create(createPostData: Omit<Post, 'id' | 'createdAt'>): Post {
//     const newPost: Post = {
//       id: this.getNextId(),
//       ...createPostData,
//       createdAt: new Date(),
//     };
//     this.posts.push(newPost);
//     return newPost;
//   }

//   // createPost(data: { title: string; content: string; authorName: string }) {
//   //   const newData = {
//   //     id: this.getNextId(),
//   //     ...data,
//   //     createdAt: new Date(),
//   //   };
//   //   this.posts.push(newData);
//   //   return newData;
//   // }

//   // update
//   update(
//     id: number,
//     updatePostData: Partial<Omit<Post, 'id' | 'createdAt'>>,
//   ): Post {
//     const index = this.posts.findIndex((post) => post.id === id);

//     if (index === -1) {
//       throw new NotFoundException(`Post with id ${id} not found`);
//     }

//     this.posts[index] = {
//       ...this.posts[index],
//       ...updatePostData,
//       updatedAt: new Date(), // optional (if added in interface)
//     };

//     return this.posts[index];
//   }

//   // delete

//   remove(id: number): { message: string } {
//     const index = this.posts.findIndex((post) => post.id === id);

//     if (index === -1) {
//       throw new NotFoundException(`Post with id ${id} not found`);
//     }
//     this.posts.splice(index, 1);
//     return { message: `Post with id ${id} is successfully deleted` };
//   }
// }
