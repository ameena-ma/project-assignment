import React, { useState } from 'react'
import axios from 'axios'

import { useEffect } from 'react'


const Dashboard= () => {
    const[data,setData] = useState([])
    const url="https://fakestoreapi.com/products"
  
      
      useEffect(()=>{
        const fetchData = async ()=>{
            try{
                const response = await axios.get(url)
                console.log(response)
            } catch (error){
                console.error(error)
            }
        }
        fetchData()

      },[] )

      return (
        <div className='bg-beige-800 shadow-lg text-center text-3xl p-10'>
      Products
    </div>
  )
}

export default Dashboard
