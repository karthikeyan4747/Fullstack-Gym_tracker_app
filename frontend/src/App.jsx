import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'


function App() {
  const [data,setData] = useState([])
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  const fetchgym = () => {
    axios.get('http://localhost:3000/gym').then((res)=> setData(res.data));
  }

  useEffect(()=>{
    fetchgym();
  },[])

  const sendgym = () =>{
    axios.post('http://localhost:3000/gym',{exercise,sets,reps,weight}).then(()=>{
      setExercise('');
      setReps('');
      setSets('');
      setWeight('');
      fetchgym();
    })
  }

  const deletebtn = (id) => {
    axios.delete(`http://localhost:3000/gym/${id}`).then(()=>{
      fetchgym();
    })
  }

  return(
    <div>
      <h1>Gym_Tracker</h1>
      <label htmlFor='exersice-inp'>Exersice  : </label>
      <input value={exercise} onChange={(e)=> setExercise(e.target.value)} id='exersice-inp' />
      <br /><br />
      <label htmlFor='sets-inp'>Sets  : </label>
      <input value={sets} onChange={(e)=> setSets(e.target.value)} id='sets-inp' />
      <br /><br />
      <label htmlFor='reps-inp'>Reps  : </label>
      <input value={reps} onChange={(e)=> setReps(e.target.value)} id='reps-inp' />
      <br /><br />
      <label htmlFor='weight-inp'>Weight(KG)  : </label>
      <input value={weight} onChange={(e)=> setWeight(e.target.value)} id='weight-inp' />
      <br></br> <br></br>
      <button onClick={sendgym}>Submit</button>

      <ul>
        {data.map(datas => (
          <div>
          <li key={datas.id}>Exersice:{datas.exercise}<br /><br />Sets:{datas.sets}<br /><br />Reps:{datas.reps}<br /> <br /> Weight:{datas.weight}<br /><br /></li>
          <button onClick={()=>deletebtn(datas.id)}>Delete</button>
        </div>
        ))}
        
      </ul>

    </div>
  )
  
}

export default App
