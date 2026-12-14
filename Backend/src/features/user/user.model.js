import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

import { ROLE_VALUES, ROLES } from "../../constant/roles.constant.js";
import { maxLength } from "zod";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Username is required'],
            trim: true,
            minLength: 2,
            maxLength: 50
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minLength: 8,
            maxLength: 60,
            select: false // excludes password from query results by default
        },
        phone: {
            type: String,
            required: [true, 'Password is required'],
            trim: true,
            minLength: 10
        },
        role: {
            type: String,
            enum: ROLE_VALUES,
            default: ROLES.CUSTOMER
        },
        team: {
            type: String,
            trim: true,
        },
        isActive: {
            type: Boolean,
            default: true
        },
        lastLoginAt: Date
    }, 
    {
        timestamps: true
    }
);

// Hash password before saving
userSchema.pre('save',  async function () {
    if (!this.isModified('password')) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 12);
});

// Compare password before login
userSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
}

// Hash password before update password
userSchema.pre('findOneAndUpdate', async function () {
    const update = this.getUpdate();
    if (!update) return;
    
    const password = update.password ?? update.$set?.password;
    if (password) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        if(update.password) update.password = hashedPassword;
        if(update.$set?.password) update.$set.password = hashedPassword;
    }
});

export default mongoose.model('User', userSchema);