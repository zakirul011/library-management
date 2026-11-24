import bcrypt from 'bcrypt';

const generateHash = async (password: string) => {
    return await bcrypt.hash(password, 10)
}

const compareHash = async (password: string, hashPassword: string) => {
    return await bcrypt.compare(password, hashPassword)
}


export const passwordHelpers = {
    generateHash,
    compareHash
}