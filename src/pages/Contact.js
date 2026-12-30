import React,{Fragment, useState} from 'react'

function Contact() {
const mycolor = "red";
let name="Aaysha Ansari";
const user={name:"Anha",age:40,phone:"5454548545"};
const emp=[{name:"Rehnuma",age:50},{name:"Ansari",age:60,phone:"5454545450"}]

const [a , b]=useState("999999")

const xyz = ()=>{
    b("88888");
}

  return (
    <Fragment>
        <div>Name of Student: {name}</div>  
        <p>This is my Users {user.name}</p>
        <h1 style={{backgroundColor:mycolor}}>heading one</h1>
        <h1 className='abc'>this is value {a}</h1>
        <input type='button' value="change" onClick={xyz}/>
    </Fragment>
  )
}

export default Contact