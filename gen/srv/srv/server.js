const cds = require('@sap/cds')

cds.on('bootstrap', app => {
  app.get('/', (req, res) => {
    res.redirect('/odata/v4/real-time')
  })
})

module.exports = cds.server