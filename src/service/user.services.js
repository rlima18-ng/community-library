import userRepository from '../repositories/user.repositories.js'
import bcrypt from 'bcrypt'

async function creteUserService(newUser){

    const foundUser = await userRepository.findUserByEmailRepository(newUser.email)
    if(foundUser) throw new Error("User already exists!")

    // Criptografa a senha antes de armazená-la no banco
    // O número 10 representa o custo (salt rounds) do bcrypt
    // Envia os dados para o Repository criar o usuário
    // Substitui a senha original pela senha criptografada
    const passHash = await bcrypt.hash(newUser.password, 10)
    const user = await userRepository.createUserRepository({
        ...newUser,
        password: passHash
    })
    // Se o Repository não retornar um usuário, lança um erro
    if(!user) throw new Error("Error creating User")
    return user
}

async function findAllUsersService(){
    const users = await userRepository.findAllUsersRepository()
    return users
}

async function findUserByIdService(id){
    const user = await userRepository.findUserByIdRepository(id)
    if(!user) throw new Error("User not found")
    return user
}

async function updateUserService(newUser, userId) {
    const user = await userRepository.findUserByIdRepository(userId)

    if (!user) throw new Error("User not found")

    if (newUser.password) {
        newUser.password = await bcrypt.hash(newUser.password, 10)
    }

    const updatedUser = await userRepository.updateUserRepository(userId, newUser)

    return updatedUser
}

async function deleteUserService(id){
    const user = await userRepository.findUserByIdRepository(id)
    if(!user) throw new Error("User not found")
    const {message} = await userRepository.deleteUserRepository(id)
    return message

}

export default{
    creteUserService,
    findAllUsersService,
    findUserByIdService,
    updateUserService,
    deleteUserService

}