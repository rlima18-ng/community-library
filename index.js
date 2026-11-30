import express from 'express'
import userRouters from './src/routes/user.routes.js'

const app = express()
app.use(express.json()) // para que o express entenda o formato json
app.use(userRouters)

/* const users = []

// entendendo sobre rotas no express
// Method: GET, POST, PUT/PATCH, DELETE
// NAME: /users todas as rotas devem estar no plural 
// Callback functions ou ( => ) Arrow functions onde executamos o backend (logica, regras de negocio, etc)

 app.post('/users', (req, res) => {
  const body = req.body
  users.push(body)
  res.status(201).send({Message: "Usuario cadastrado com sucesso"})
})

app.get("/users", function(req, res){
  res.send({Message: "Esses são os usuarios cadastrados", users})
}) */

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})