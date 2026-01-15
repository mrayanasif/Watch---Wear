import React from 'react'

export default function CardComp(props) {
       let{title,img,desc,price,}=props

  return (
        <div className='prod'>
        <img src={img} alt=""/>
        <h1>{title}</h1>
        <h2>{price}</h2>
        <h3>{desc}</h3>
     </div>
   
  )
}
