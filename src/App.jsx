import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { QUESTIONS } from './question.jsx'

let i = 0;

function App() {

  const [value, setValue] = useState(QUESTIONS[i]);

  function change(val){
    setValue(val);
  }

  return (
    <div>
      <h2>QUIZ GAME</h2>
      <div className='card'>
        <div className='scroll'>
          <div className='gradient-text'>
            <h4>{value.ques}</h4>
         
              <div className='part'>
                <label className='container'>{value.choice1} 
                  <input type="radio" id="chce1" name="radio"/> 
                  <span class="checkmark"></span>
                </label><br/>
                
                <label className='container'>{value.choice2}
                  <input type="radio" id="chce2" name="radio"/>
                  <span class="checkmark"></span>
                </label><br/>  
                
                <label className='container'>{value.choice3}
                  <input type="radio" id="chce3" name="radio"/>
                  <span class="checkmark"></span>
                </label><br/>
                
                <label className='container'>{value.choice4}
                  <input type="radio" id="chce4" name="radio"/>
                  <span class="checkmark"></span>
                </label><br/><br/>
              </div>
           
          </div>
          <button>SUBMIT</button>
        </div>
      </div>
    </div>
  )
}

export default App
