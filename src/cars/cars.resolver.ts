import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { CarsService } from './cars.service';
import { Car } from './entities/car.entity';
import { CreateCarInput } from './dto/create-car.input';
import { UpdateCarInput } from './dto/update-car.input';
import { User } from 'src/user/entities/user.entity';
import { UserService } from 'src/user/user.service';
import { UserModule } from 'src/user/user.module';

@Resolver(() => Car)
export class CarsResolver {
  constructor(
    private readonly carsService: CarsService,
    private readonly userService: UserService,
  ) {}

  @Mutation(() => Car)
  createCar(@Args('createCarInput') createCarInput: CreateCarInput) {
    return this.carsService.create(createCarInput);
  }

  @Query(() => [Car], { name: 'cars' })
  findAll() {
    return this.carsService.findAll();
  }

  @Query(() => Car, { name: 'car' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.carsService.findOne(id);
  }

  // @Mutation(() => Car)
  // updateCar(@Args('updateCarInput') updateCarInput: UpdateCarInput) {
  //   return this.carsService.update(updateCarInput.id, updateCarInput);
  // }

  @Mutation(() => Car)
  removeCar(@Args('id', { type: () => Int }) id: number) {
    return this.carsService.remove(id);
  }

  @ResolveField('owners', () => [User])
  async getOwner(@Parent() car: Car) {
    const { id } = car;
    console.log(`Here is what`, id);
    return this.userService.findUserFilter(id);
  }
}
