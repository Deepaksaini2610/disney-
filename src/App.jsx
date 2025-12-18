import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Components/Login'
import Header from './Components/Header'
import Home from './Pages/Home'
import Search from './Pages/Search'
import Watchlist from '../Watchlist'
import Originals from './Pages/Originals'
import Movies from './Pages/Movies'
import Series from './Pages/Series'
BrowserRouter
const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home/>} />
        <Route path="/Search" element={<Search/>} />
        <Route path="/Originals" element={<Watchlist/>} />
        <Route path="/originals" element={<Originals/>} />
        <Route path="/movies" element={<Movies/>} />
        <Route path="/Series" element={<Series/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App