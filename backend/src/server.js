const http = require('node:http')

const PORT = 3000

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    })

    res.end(JSON.stringify({
        project: 'VITANEX',
        message: 'API funcionando!',
        status: 'online'
    }))
})

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})