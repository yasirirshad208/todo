import User from "../models/User.js"
import ErrorHandler from "../utils/errorHandler.js"

export const register = async (req, res, next) => {
    try {

        const { username, name, password, role } = req.body;
        const user = await User.create({ username, name, password, role });

        const token = user.jwtSign()

        res.status(201).json({
            success: true,
            user: {
                _id: user._id,
                username: user.username,
                name: user.name,
                role: user.role,
            },
            token
        })

    } catch (error) {
        next(new ErrorHandler(error.message, 500))
    }
}

export const login = async (req, res, next) => {
    try {

        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const isMatched = await user.comparePassword(password)

        if (!isMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const token = user.jwtSign()

        res.status(200).json({
            success: true,
            token,
            user: {
                _id: user._id,
                username: user.username,
                name: user.name,
                role: user.role,
            },
        })

    } catch (error) {
        next(new ErrorHandler(error.message, 500))
    }
}