import { faker } from '@faker-js/faker/locale/en';

export class UserFactory {
  static createUser(overrides = {}) {
    const fullName = faker.person.fullName();
    const email = faker.internet.email();
    const password = faker.internet.password({ length: 6 });

    const defaultUser = {
      fullName,
      email,
      password,
    };

    return { ...defaultUser, ...overrides };
  }

  static createUserWithEmail(email, overrides = {}) {
    return this.createUser({ email, ...overrides });
  }

  static createUserWithWrongPassword(overrides = {}) {
    const user = this.createUser(overrides);

    return {
      ...user,
      password: `${user.password}_wrong`,
    };
  }
}
