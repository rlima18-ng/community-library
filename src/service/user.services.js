import userRepoditory from '../repositories/user.repositories.js'

async function creteUserService(newUser){
    const user = await userRepoditory.createUserRepository(newUser)
    return user
}

export default{
    creteUserService
}