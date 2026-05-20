import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import AsideFilter from './components/AsideFilter.jsx'
import Content from './components/Content.jsx'
import CardComponent from './components/CardComponent.jsx'
import GridContent from './components/GridContent.jsx'
import './App.css'

function App() {

  const [search,setSearch] = useState("All")
  const [filters, setFilters] = useState({
    genre:"",
    platform : ""
  })


  return (
    <>
      <Header></Header>
      
      <SearchBar
        setSearch={setSearch}
      />

      <main className='layout' >

      <AsideFilter
        filters={filters}
        setFilters={setFilters}
      />

      <Content>
        
        <GridContent
          search={search}
          filters={filters}
        />

      </Content>

           


      </main>

    </>
  )
}

export default App
