import { ObjectType, Field, Int, ID } from '@nestjs/graphql';

@ObjectType()
export class Car {
  @Field(() => ID, { description: 'Example field (placeholder)' })
  id: number;

  @Field()
  name: string;

  @Field()
  speed: number;

  @Field((type) => Int, { nullable: true })
  ownerId?: number;
}
