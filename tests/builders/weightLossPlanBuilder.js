import { faker } from '@faker-js/faker/locale/en';
import { ACTIVITY } from '../../pages/menuPlanner.page.js';

export class WeightLossPlanBuilder {
  constructor() {
    const weight = faker.number.int({ min: 60, max: 120 });

    this.data = {
      weight,
      target: weight - faker.number.int({ min: 2, max: 10 }),
      height: faker.number.int({ min: 155, max: 195 }),
      age: faker.number.int({ min: 18, max: 60 }),
      gender: faker.helpers.arrayElement(['male', 'female']),
      activity: faker.helpers.objectKey(ACTIVITY),
      speed: faker.helpers.arrayElement([0.25, 0.5, 1]),
    };
  }

  withWeight(weight) {
    const gap = this.data.weight - this.data.target;
    this.data.weight = weight;
    this.data.target = weight - gap;
    return this;
  }

  withTarget(target) {
    this.data.target = target;
    return this;
  }
  withHeight(height) {
    this.data.height = height;
    return this;
  }
  withAge(age) {
    this.data.age = age;
    return this;
  }
  withGender(gender) {
    this.data.gender = gender;
    return this;
  }
  withActivity(activity) {
    this.data.activity = activity;
    return this;
  }
  withSpeed(speed) {
    this.data.speed = speed;
    return this;
  }

  male() {
    return this.withGender('male');
  }
  female() {
    return this.withGender('female');
  }

  build() {
    return { ...this.data };
  }
}
