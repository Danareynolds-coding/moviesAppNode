const express = require('express')
const router =express.Router()
const axios = require('axios')
router.use(express.static('public'))

router.use('/animation', require('./api/animationRoutes'))
router.use('/classic', require('./api/classicRoutes'))

const endpoint = ['comedy', 'drama', 'family', 'horror', 'mystery', 'western']

endpoint.forEach(endpoint=> {
  router.use(`/${endpoint}`, require(`./api/${endpoint}Routes`))
})

router.get('/', (req, res)=> {
    res.render('pages/home', {
      title:"My Movie App!",
      name:"Movie App"

    })
  })

router.use((req, res, next)=> {
    res.status(404)
    .render('pages/404', {
        title: '404',
        name: 'THAT PAGE DOES NOT EXIST'
    })
})

module.exports = router