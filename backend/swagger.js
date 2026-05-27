const swaggerAutogen = require('swagger-autogen')()

const outputFile = './swagger-output.json'
const endpointsFiles = ['./app.js']

const doc = {
  info: {
    title: 'PAX Portfolio API',
    description: 'REST API for tracking investment assets (ativos), contributions (aportes), and currencies (moedas)',
    version: '1.0.0',
  },
  host: 'localhost:5000',
  schemes: ['http'],
  tags: [
    { name: 'Ativos', description: 'Investment assets' },
    { name: 'Aportes', description: 'Buy/sell contributions' },
    { name: 'Moedas', description: 'Currencies' },
    { name: 'Consolidado', description: 'Portfolio summary' },
  ],
}

swaggerAutogen(outputFile, endpointsFiles, doc)
