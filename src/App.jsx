// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
 

  return (
    <>
      <div>
        <div className="top">
          <div>
             <h3>ALICE</h3>
          </div>
            <div className='links'>
                  <a href="">Movies</a>
                  <a href="">Series</a>
                  <a href="">contact</a>
            </div>
            
            <div className="media">
               <i className='fab fa-facebook'></i>
               <i className='fab fa-twitter'></i>
               <img src="../src/assets/menu.png" alt="" />
            </div>
        </div>

        <div className='center'>
              <h1 className='tagline'><span>Find the Perfect </span>
                <span>Movie Anytime</span></h1>
              <a className='watchmore' href="">watch more</a>
        </div>

        <div className="bottom">
           <p>&copy; 2025 Alice. All rights reserved.</p>
        </div>
      </div>
    </>
  )
}

export default App
