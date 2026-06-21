import React from 'react'

function Students(props) {
  return (
    <>
    <div>
        <p><img src={props.link} alt={props.name} /></p>
        <p>Name : {props.name}</p>
        <p>Age : {props.age}</p>
    </div>
    </>
  )
}

export default Students