import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([])
  const [filteredData , setFilteredData] = useState([])
  const [selectedRow, setSelectedRow] = useState(5)
  const [currentPage, setCurrentPage ] = useState(1)
  const URL = "https://jsonplaceholder.typicode.com/posts"
  console.log(data)
  const totalPages = (data.length)/selectedRow


  const handleChange = (e)=>{
    setSelectedRow(()=>+e.target.value)
    const resp= data.slice(currentPage, +(e.target.value)+1)
    setFilteredData([...resp])
  }

  const handlePrev = ()=>{
    if(currentPage>1){

      const prev= selectedRow* (currentPage-1)
      const resp = data.slice(selectedRow * (currentPage-1-1), prev )  
      setFilteredData([...resp])
      setCurrentPage((currentPage)=>currentPage-1)
    }
  }
  
  const handleNext = ()=>{
    if(currentPage+1 <=totalPages){

      const next= selectedRow* (currentPage+1)
      const resp = data.slice(currentPage*selectedRow, next )  
      setFilteredData(resp)
      setCurrentPage((currentPage)=> currentPage+1)
    } 
  }

  const handleJump = (e)=>{
    const jumpPage = e.target.value
    if(jumpPage <= totalPages){
    const jumpPage= e.target.value
    const resp = data.slice(selectedRow*(jumpPage-1) , selectedRow*jumpPage);
    setFilteredData(resp)
    setCurrentPage((currentPage)=> currentPage+1)
    }
    
  }
  
  useEffect(()=>{
    const fetchedData = async()=>{
      const resp = await fetch(URL);
      const allData = await resp.json()
      setData(allData) 
      setFilteredData(allData.slice(0,selectedRow))
    }

    fetchedData();
    
  }, [])

  return (
    <>
      <div className='container'>
        <h1>Implement Pagination</h1>
        <div style={{marginBottom: "20px"}}>
          <input onChange={handleJump} type="text" placeholder='Enter page to jump...'/>
        </div>
          <select style={{marginBottom: "20px"}} value={selectedRow} onChange={handleChange} >
            
            <option value="5">5 rows</option>
            <option value="6">6 rows</option>
            <option value="7">7 rows</option>
            <option value="8">8 rows</option>
            <option value="9">9 rows</option>
            <option value="10">10 rows</option>
          </select>
        <div className='pagination-button-container' style={{display: "flex" , gap: "20px"}}>
          <button onClick={handlePrev} className='btn'>⬅ Prev</button>
          <div onClick={handlePrev} style={{backgroundColor:"#ddd", padding: "2px ", cursor: "pointer"}}
          >{currentPage-1}</div>
          <div style={{textAlign: "center" , padding: "2px", borderRadius:"3px", fontWeight: "bold", backgroundColor: "#ddd" }}>
            Page {currentPage}
          </div>
          <div onClick={handleNext} style={{backgroundColor:"#ddd", padding: "2px " , cursor: "pointer"}}>{currentPage+1}</div>
          <button onClick={handleNext} className='btn'>Next ➡</button>
        </div>
        <section className='contents'>
          {
            filteredData &&
            filteredData.map((item, ind)=>(
              
              <div key={ind}>
               <span>{item.id}</span> {item.title}
              </div>
            ))
          }
        </section>
      </div>
    </>
  )
}

export default App
