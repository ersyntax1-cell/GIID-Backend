import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { UserDto } from './dto/user.dto';
import { User, UserDocument } from './schema/user.schema';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
    ) { }

    async create(user: UserDto): Promise<UserDocument> {
        const exists = await this.findByName(user.name);
        if (exists) {
            throw new BadRequestException('A user with this username already exists.');
        }

        const hashedPassword = await bcrypt.hash(user.password, 10);
        const newUser = new this.userModel({
            ...user,
            password: hashedPassword
        });

        return newUser.save();
    }

    async findByName(name: string) {
        return this.userModel.findOne({ name }).exec();
    }

    async findById(id: Types.ObjectId): Promise<UserDocument | null> {
        return this.userModel.findById(id).exec();
    }

    async validateUser(name: string, password: string): Promise<UserDocument | null> {
        const user = await this.findByName(name);
        if (!user) return null;

        const isMatch = await bcrypt.compare(password, user.password);
        return isMatch ? user : null;
    }
}
