import React,{useEffect, useState} from 'react'



const BlogList = () => {
    const [data, setData] = useState([])

    useEffect(()=> {
        fetch("http://localhost:5001/blogs")
        .then(res=> res.json())
        .then(data=> setData(data))
        .catch(err=> console.log("Api failed",err))
    },[])

    return (
    <div className='list'>
        <ul>
            {data.map((item)=> (<li key={item.id}>{item.title} - {item.body}</li>))}
        </ul>
    </div>
  )
}

export default BlogList