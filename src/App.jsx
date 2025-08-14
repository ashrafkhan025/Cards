import Usercard from "./componenets/Usercard";
import love_babbar from './assets/love_babbar.jpeg'
import maharana_pratap from './assets/maharana_pratap.jpeg'
import mahatama_gandhi from './assets/mahatama_gandhi.jpeg'

function App() {
  return (
    <div className="container" >
      <Usercard name="Love babbar" desc="love" image={love_babbar} 
      style=
        {{"border-radius":"10px"}}/>
      <Usercard name="maharana pratap" desc="maharana pratap" image={maharana_pratap} style=
        {{"border-radius":"10px"}}/>
      <Usercard name ="mahatama gandhi" desc="mahatama gandhi" image={mahatama_gandhi} style=
        {{"border-radius":"10px"}}/>


    </div>
  )
}

export default App;
