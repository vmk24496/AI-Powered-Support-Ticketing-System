import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

import { ROLE_VALUES, ROLES } from "../../constant/roles.constant.js";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Username is required'],
            trim: true,
            minLength: [3, 'Username must be at least 3 characters'],
            maxLength: [100, 'Username must be at most 100 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minLength: 8,
            select: false // excludes password from query results by default
        },
        phone: {
            type: String,
            required: false,
            trim: true,
            minLength: [10, 'Phone number should be minimun 10 characters'],
            maxLength: [10, 'Phone number should be maximum 10 characters'],
            match: [/^\d{10}$/, 'Invalid Phone Number'],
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