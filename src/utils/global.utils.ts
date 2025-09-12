import bcrypt from "bcryptjs"

/**
 * Check if the password matches the hash password
 * @param {string} password string
 * @param {string} userPassword string
 * @returns {boolean}
 */
export const isPasswordValid = async (password: string, userPassword: string ): Promise<boolean> => {
    return await bcrypt.compare(password, userPassword)
}