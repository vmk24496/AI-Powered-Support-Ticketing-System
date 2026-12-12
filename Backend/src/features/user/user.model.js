import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Username is required'],
            trim: true,
            minLength: [3, 'Username should be minimum 3 characters'],
            maxLength: [100, 'Username should be maximum 100 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            unique: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minLength: [5, 'Password must be at least 5 characters long'],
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