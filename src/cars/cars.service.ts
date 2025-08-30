import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarInput } from './dto/create-car.input';
import { UpdateCarInput } from './dto/update-car.input';
import { Car } from './entities/car.entity';
import { ID, Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { NotFoundError } from 'rxjs';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class CarsService {
  private carsArr: Car[] = [];
  private carId: number = 0;
  create(createCarInput: CreateCarInput) {
    let newCar = {
      ...createCarInput,
      id: ++this.carId,
    };

    this.carsArr.push(newCar);
    return newCar;
  }

  findAll(): Car[] {
    return this.carsArr;
  }

  findOne(id: number): Car {
    let carInArr = this.carsArr.find((p) => p.id == id);
    if (!carInArr) {
      throw new NotFoundException(`Car not found`);
    }
    return carInArr;
  }

  // update(id: number, updateCarInput: UpdateCarInput) {
  //   return `This action updates a #${id} car`;
  // }

  remove(id: number) {
    let carIndex = this.carsArr.findIndex((p) => p.id == id);
    let removedCar = this.carsArr.splice(carIndex, 1)[0];
    return removedCar;
  }
}
