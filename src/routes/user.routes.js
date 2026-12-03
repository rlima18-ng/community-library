import {Router} from 'express'
import userController from '../controller/user.controllers.js'
import {validate, validateParams} from '../middlewares/validation.middlewares.js'
import {userSchema} from '../schema/user.schema.js'

const router = Router()

router.post('/users', validate(userSchema), userController.createUserController)

router.get('/users', userController.findAllUsersController)

//na ROTA quando utilizamos o :id, estamos dizendo que o id é um parâmetro que será passado na rota, e não um valor fixo.
router.get('/users/:id', validateParams, userController.findUserIdController)

router.patch('/users/:id', validateParams,userController.updateUserController)

router.delete('/users/:id', validateParams, userController.deleteUserController)

export default router