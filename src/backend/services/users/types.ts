export interface ISignUpUserInput {
  email: string;
  password: string;
}

export interface IUser {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUsersService {
  signUp(input: ISignUpUserInput): Promise<IUser>;
}
