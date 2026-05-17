import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from "./dtos/login.dto"
import { User, UserDocument } from 'src/user/schema/user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';



@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>,
        private readonly jwtservice: JwtService
    ) { }

    async signup(signupDto: SignupDto) {
        const { name, email, password } = signupDto;

        const isEmailExits = await this.userModel.findOne({ email });
        if (isEmailExits) {
            throw new Error('Email already exists');
        }

        const hashedPassword = await this.hashPassword(password);

        const user = await this.userModel.create({
            name,
            email,
            password: hashedPassword
        });

        const token = this.jwtservice.sign({
            id: user?._id,
            email: email
        })

        return {
            message: 'User created successfully',
            token: token
        };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto

        const userExits = await this.userModel.findOne({ email })

        if (!userExits) {
            throw new Error('Invalid Credentials')
        }

        const isPasswordMatch = await bcrypt.compare(password, userExits.password)

        if (!isPasswordMatch) {
            throw new Error('Invalid Credentials')
        }

        const token = this.jwtservice.sign({
            id: userExits._id,
            email: email
        })

        return {
            message: 'User Login Successfully',
            token : token
        }
    }

    

    private async hashPassword(password: string) {
        return await bcrypt.hash(password, 10);
    }
}