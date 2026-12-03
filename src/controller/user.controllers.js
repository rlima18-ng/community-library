import userService from '../service/user.services.js'

async function createUserController(req, res){
    const newUser = req.body;

    try{
        const user = await userService.creteUserService(newUser)
        res.status(201).send({user})
    } catch (err){
        res.status(400).send(err.message)
    }
}

async function findAllUsersController(req, res){
    try{
        const users = await userService.findAllUsersService()
        res.status(200).send({users})
    }catch (err){
        res.status(404).send(err.message)
    }
}

async function findUserIdController(req, res){
    const{id} = req.params;

    try{
        const user = await userService.findUserByIdService(id)
        res.send({user})
    }catch(err){
        res.status(404).send(err.message)
    }
}

async function updateUserController(req, res){
    const newUser = req.body;
    const {id} = req.params;
    
    try{
        const updatedUser = await userService.updateUserService(newUser, id)
        res.status(200).send({updatedUser})
    } catch (err){
        res.status(400).send(err.message)
    }
}

async function deleteUserController(req, res){
    const {id} = req.params;
    try{ 
        const message = await userService.deleteUserService(id)
        res.send({message})
    } catch(err){
        res.status(404).send(err.message)
    }
}

export default {
    createUserController,
    findAllUsersController,
    findUserIdController,
    updateUserController,
    deleteUserController
}