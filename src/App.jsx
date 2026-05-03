import axios from 'axios'
axios.defaults.baseURL = import.meta.env.VITE_API_SERVER

const App = ()=>{

  const createProduct =async ()=>{
     try{
       const {data} = await axios.post("/product")
      console.log(data.message)
     }
     catch(err)
     {
      alert(err.message)
     }
  }

  const fetchProduct =async ()=>{
    try{
       const {data} = await axios.get("/product")
      console.log(data.message)
     }
     catch(err)
     {
      alert(err.message)
     }
  }

  const fetchProductById =async ()=>{
   try{
       const {data} = await axios.get("/product/gyfff")
      console.log(data.message)
     }
     catch(err)
     {
      alert(err.message)
     }
  }

  const updateProduct =async ()=>{
    try{
       const {data} = await axios.put("/product/tfy")
      console.log(data.message)
     }
     catch(err)
     {
      alert(err.message)
     }
  }

  const deleteProduct =async ()=>{
    try{
       const {data} = await axios.delete("/product/huytygg")
      console.log(data.message)
     }
     catch(err)
     {
      alert(err.message)
     }
  }


  return (
    <div>
      <button onClick={createProduct}>create</button>
      <button onClick={fetchProduct}>fetch</button>
      <button onClick={fetchProductById}>fetchById</button>
      <button onClick={updateProduct}>update</button>
      <button onClick={deleteProduct}>delete</button>
    </div>
  )
}

export default App