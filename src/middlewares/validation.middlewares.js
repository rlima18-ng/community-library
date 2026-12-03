import { userIdSchema } from "../schema/user.schema.js";

const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body)
        next();
    } catch(e){
        res.status(400).json({error: e.issues})
    }
}

const validateParams = (req, res, next) => {
    try {
        // para adicionar como number podemos colocar o parseInt(req.params.id) ou Number(req.params.id) mas nesse caso usamos o + 
        const id =+ req.params.id;
        userIdSchema.parse({ id})
        next();
    } catch(e){
        res.status(400).json({error: e.issues})
    }
}

export {validate, validateParams}