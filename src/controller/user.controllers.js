import userService from '../service/user.services.js'

async function creteUserController(req, res){
    const newUser = req.body;

    try{
        const user = userService.creteUserService(newUser)
        res.status(201).send({user})
    } catch (err){
        return res.status(400).send(err.message)
    }
}

export default {
    creteUserController
}