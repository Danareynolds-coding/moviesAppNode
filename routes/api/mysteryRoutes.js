const express = require('express')
const router = require('express').Router()
const axios = require('axios')
const {paginationResults, buildMovieArr} = require('../../helpers/pagination')


router.get('/', (req, res)=>{
  const url = "https://api.sampleapis.com/movies/mystery"
  const pageData = paginationResults(req)
  let movieArr = []
  axios.get(url)
    .then(resp =>{
      const movieArrData = buildMovieArr(resp.data, movieArr,pageData.startIdx, pageData.endIdx, pageData.page)
      res.render('pages/movies',{
        title: 'Mystery Movies',
        name:'Mystery Movies',
        data:movieArrData.arr,
        prev:movieArrData.prev,
        next:movieArrData.next,
         endpoint:'mystery'
      })
    })
  })
  
  router.get('/:id',(req,res)=> {
     const id = req.params.id
     const url = `https://api.sampleapis.com/movies/mystery/${id}`
     axios.get(url)
       .then(resp => {
         res.render('pages/singleMovie', {               
          title:resp.data.title,
          name:resp.data.title,
          img:resp.data.posterURL,
          imdbId:resp.data.imdbId,
          prev:resp.data.id - 1,
          next:resp.data.id + 1,
          movie:resp.data
          
         })
       })
  }) 
      
module.exports = router