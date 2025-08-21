
import './App.css'
import Player from './component/Player'

const usePlayers = fetch('http://localhost:3000/players').then(res => res.json())

function App() {

  return (
    <>
    <div className='main'>
       <h1>Best Player IN The World</h1>
     <Player usePlayers={usePlayers}></Player>
    </div>
    </>
  )
}

export default App
