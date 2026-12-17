const http = require('node:http')
const handler = require('./handler')

const port = Number(process.env.PORT || 3000)
http.createServer(handler).listen(port, '127.0.0.1', () => {
  console.log('VITANEX API http://127.0.0.1:' + port)
})
