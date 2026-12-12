import userModel from '../user/user.model.js';

import { MESSAGES } from '../../constant/alert_messages.constant.js';
import { HTTP_STATUSCODE } from '../../constant/http_statuscode.constant.js';
import { ROLES } from '../../constant/roles.constant.js';
import { sendError } from '../../utils/sendError.js';
import { generateRefreshToken, hashToken, REFRESH_TOKEN_TIL_MS, signAccessToken } from '../../utils/token.js';
import refreshTokenModel from '../refresh-token/refreshToken.model.js';

const toUserDataTransferObj = (user) => ({
    id: user._id,
    username: user.username,
    email: user.email,
    phone: user.phone,
    role: user.role,
    team: user.team,
    status: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
});

const issueTokens = async (user, meta = {}) => {
    const refreshToken = generateRefreshToken();
    await refreshTokenModel.create({
        user: user._id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TIL_MS),
        userAgent: meta.userAgent,
        ip: meta.ip
    });

    return { accessToken: signAccessToken(user), refreshToken };
}

// ------------------------------------------------------------------------------------------------

export const register = async (req) => {
    const { username, email, password, phone } = req.body;

    // check if user already exists
    const isUserExist = await userModel.exists({ email });
    if (isUserExist) {
        throw sendError(HTTP_STATUSCODE.CONFLICT, MESSAGES.EMAIL_ALREADY_REGISTERED);
    }

    // public registration is always a customer - here password gets hashed via pre-save method written is user model
    const user = await userModel.create({ username, email, password, phone, role: ROLES.CUSTOMER });

    return toUserDataTransferObj(user);
}

// ------------------------------------------------------------------------------------------------

export const login = async ({ email, password }, meta) => {
    // check if user exists
    const user = await userModel.findOne({ email }).select('+password');
    if (!user) {
        throw sendError(HTTP_STATUSCODE.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
    }

    // check password match
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
    }

    // check user is active
    if (!user.isActive) {
        throw sendError(HTTP_STATUSCODE.FORBIDDEN, MESSAGES.ACCOUNT_DEACTIVATED);
    }

    user.lastLoginAt = new Date();
    await user.save();

    const tokens = await issueTokens(user, meta);

    return { user: toUserDataTransferObj(user), ...tokens };
}

// ------------------------------------------------------------------------------------------------

export const refresh = async (rawToken, meta) => {
    if (!rawToken) throw sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.REFRESH_TOKEN_INVALID);

    const tokenHash = hashToken(rawToken);

    // Atomic rotate: only one request can revoke a valid token
    const stored = await refreshTokenModel.findOneAndUpdate(
        { tokenHash, revokedAt: null, expiresAt: { $gt: new Date() } },
        { revokedAt: new Date() }
    );

    if (!stored) {
        // A revoked token being reused suggests theft, so revoke all sessions of that user
        const reused = await refreshTokenModel.findOne({ tokenHash });
        if (reused?.revokedAt) {
            await refreshTokenModel.updateMany({ user: reused.user, revokedAt: null }, { revokedAt: new Date() });
        }
        throw sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.REFRESH_TOKEN_INVALID);
    }

    const user = await User.findById(stored.user);
    if (!user || !user.isActive) {
        throw sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.REFRESH_TOKEN_INVALID);
    }

    const tokens = await issueTokens(user, meta);
    return { user: toUserDataTransferObj(user), ...tokens };
};

// ------------------------------------------------------------------------------------------------

export const logout = async (rawToken) => {
    if (!rawToken) return;
    await refreshTokenModel.updateOne(
        { tokenHash: hashToken(rawToken), revokedAt: null },
        { revokedAt: new Date() }
    );
};

// ------------------------------------------------------------------------------------------------

export const getMe = async (userId) => {
    
    // Check user exists or not
    const user = await userModel.findById(userId);
    if (!user) {
        throw sendError(HTTP_STATUSCODE.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
    }

    return toUserDataTransferObj(user);
};
