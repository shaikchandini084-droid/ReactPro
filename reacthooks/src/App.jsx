// App.js
import Greeting from "./Greeting";

function App() {
  const name = "Kartheek";

  return (
    <div>
      <h1>Welcome to the learning of React</h1>
      <Greeting name={name} age={22} />
    </div>
  );
}

export default App;