import Student from "./Student";
import Counter from "./Counter";

function App(){

  return(
    <div>

      <h1>Student Dashboard</h1>

      <Student 
        name="Hazeed"
        course="React JS"
      />

      <Counter/>

    </div>
  )
}

export default App;