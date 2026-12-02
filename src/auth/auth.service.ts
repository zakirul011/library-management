import { pool } from "../config/db";
import { jwtHelpers } from "../utils/jwtHelpers";
import { passwordHelpers } from "../utils/passwordHelpers";
import type { IUser } from "./auth.interface";

const register = async (payload: IUser) => {
    const { name, email, password, role } = payload
    const hashPassword = await passwordHelpers.generateHash(password)

    const result = await pool.query(`
                INSERT INTO users(name, email, password, role)
                VALUES ($1, $2, $3, $4) RETURNING id, name, email, role
            `, [name, email, hashPassword, role])
    return result.rows[0]
}

const login = async (email: string, password: string) => {
    const fetchedUser = await pool.query<IUser>(`SELECT * FROM users WHERE email = $1`, [email])

    const user = fetchedUser.rows[0]

    if (!user || !passwordHelpers.compareHash(password, user.password as string)) {
        throw new Error("Invalid email or password!");
    }

    const token = jwtHelpers.generateToken({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    })

    // delete user.password
    const { password: _, ...userInfo } = user

    return { userInfo, token }
}

export const authService = {
    register, login
}