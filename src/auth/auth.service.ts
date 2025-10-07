import { Injectable } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // getAuthHello(): string {
  //   return 'hello auth word';
  // }
  private users: { username: string; password: string }[] = [];

  async register(username: string, password: string) {
    try {
      const hashPassword = await bcrypt.hash(password, 10);
      const newUser = { username, password: hashPassword };
      this.users.push(newUser);
      console.log(newUser, 'newUser');
      console.log('success');
    } catch (error) {
      console.error('Error hashing password:', error);
    }
  }
}
