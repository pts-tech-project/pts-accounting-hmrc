const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const AuthModel = require("../models/authModel");
const AppError = require("../errors/AppError");

const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await AuthModel.findUserByEmail(normalizedEmail);

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    if (user.status !== "active") {
        throw new AppError(
            "Your account is not active. Please contact an administrator.",
            403
        );
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatches) {
        throw new AppError("Invalid email or password", 401);
    }

    const roles = await AuthModel.findRolesByUserId(user.id);

    const permissions =
        await AuthModel.findPermissionsByUserId(user.id);

    const roleCodes = roles.map((role) => role.code);

    const accessToken = jwt.sign(
        {
            sub: user.id,
            restaurantId: user.restaurant_id,
            branchId: user.branch_id,
            roles: roleCodes
        },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn:
                process.env.JWT_ACCESS_EXPIRES_IN || "15m"
        }
    );

    await AuthModel.updateLastLogin(user.id);

    return {
        accessToken,
        user: {
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            restaurantId: user.restaurant_id,
            branchId: user.branch_id,
            roles,
            permissions
        }
    };
};

module.exports = {
    login
};