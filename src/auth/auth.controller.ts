import { Controller } from '@nestjs/common';
import { Post, Body } from '@nestjs/common';
import { Res } from '@nestjs/common';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';
import { AuthService } from './auth.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
   constructor(private readonly authService: AuthService) { }

   @Post('signup')
   async signup(@Body() signupDto: SignupDto) {
      return this.authService.signup(signupDto);
   }

   @Post('login')
   async login(@Body() loginDto: LoginDto) {
      return this.authService.login(loginDto);
   }

   @Post('logout')
   async logout(@Res() res) {
      res.clearCookie('token');
      return { message: 'Logged out' };
   }


}