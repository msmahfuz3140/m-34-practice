
import { Suspense } from 'react'
import './App.css'
import Navbar from './Components/Header/Navbar'
import Nav from './Components/Navbar/Nav'
import PricingOftions from './Components/PricingOftions/PricingOftions'
import ResultsChard from './Components/ResultsChart/ResultsChard'
import axios from 'axios'
import MarksChart from './Components/MarksChart/MarksChart'

const pricingPromiss = fetch('pricingData.json').then(res => res.json());

const marksPromiss = axios.get('resultsData.json');

function App() {


  return (
    <div>
      <header>
        <Navbar></Navbar>
        <Nav></Nav>
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-xl text-primary"></span>}>
          <PricingOftions pricingPromiss={pricingPromiss}></PricingOftions>
        </Suspense>

        <Suspense fallback={<span className="loading loading-spinner loading-xl text-primary"></span>}>
          <MarksChart marksPromiss={marksPromiss}></MarksChart>
        </Suspense>

        <ResultsChard></ResultsChard>
      </main>
    </div>
  )
}

export default App
