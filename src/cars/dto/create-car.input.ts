import { InputType, Field, Int } from '@nestjs/graphql';
// import { User } from 'src/user/entities/user.entity';

@InputType()
export class CreateCarInput {
  @Field()
  name: string;

  @Field((type) => Int)
  speed: number;

  @Field((type) => Int, { nullable: true })
  ownerId?: number;
}
