import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header';
import Cards from './Cards.Jsx';
import {Provider} from "react-redux";
import stores from './Stored';

function App() {

  return (
    <Provider store = {stores}>
        <Header/>
        <Cards/>
    </Provider>
  )
}

export default App
