import bcrypt from "bcryptjs"
import fs from "fs";

/**
 * Check if the password matches the hash password
 * @param {string} password string
 * @param {string} userPassword string
 * @returns {boolean}
 */
export const isPasswordValid = async (password: string, userPassword: string ): Promise<boolean> => {
    return await bcrypt.compare(password, userPassword)
}


export const deleteFile = async (filePath: string) => {
    fs.unlink(filePath, (error) => {
        if(error){
            console.log("Error deleting file: ", error.message)
        } else {
            console.log("Delete file: ", filePath)
        }
    })
}