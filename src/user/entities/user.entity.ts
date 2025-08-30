import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => ID, { description: 'Example field (placeholder)' })
  ID: number;

  @Field()
  name: string;

  @Field()
  email: string;
}
