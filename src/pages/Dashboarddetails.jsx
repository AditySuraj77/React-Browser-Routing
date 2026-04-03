import React from 'react'
import { useParams } from 'react-router-dom'

function Dashboarddetails() {
    const params = useParams()
  return (
    <div><h1>{params.id} Dashboard Details</h1></div>
  )
}

export default Dashboarddetails