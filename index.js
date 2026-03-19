const express = require('express')
const bodyParser = require('body-parser')
const { v4: uuidv4 } = require('uuid')

const app = express()
const PORT = 3000

app.use(bodyParser.json())

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})

let livros = [
    {
        id: '1',
        conteudo: 'livro engraçado',
        autor: 'Jaime'
    }
]

app.get('/livros', (req, res) => {
    res.status(200).send(livros)
})

app.get('/livros/:id', (req, res) => {
    const livro = livros.find(l => l.id === req.params.id)
    if(!livro){
        return res.status(404).send("Esse livro não existe")
    }
    res.status(200).send(livro)
})

app.post('/livros', (req, res) => {
    const livro = {
        id: uuidv4(),
        conteudo: req.body.conteudo,
        autor: req.body.autor
    }
    if(livro.conteudo && livro.autor) {
        livros.push(livro)
        res.status(201).send(livros)
    }else{
        res.status(400).send('erro: Conteúdo ou autor não adicionados')
    }
   
})

app.put('/livros/:id', (req, res) => {
    const livro = livros.find(l => l.id === req.params.id)
    if(!livro){
        return res.status(404).send("Esse livro não existe")
    }
    if(!req.body.conteudo || !req.body.autor){
        return res.status(400).send('erro: Conteúdo ou autor não atualizados')
    }
    livro.conteudo = req.body.conteudo
    livro.autor = req.body.autor
    res.status(200).send(livro)
})

app.delete('/livros/:id', (req, res) => {
    const index = livros.findIndex(l => l.id === req.params.id)
    if(index === -1){
        return res.status(404).send("Erro: Esse livro não existe")
    }

    const deleteLivro = livros.splice(index, 1)
    res.status(200).send('Livro deletado com sucesso')
})