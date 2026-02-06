import "./App.css";
import HelloEffect from "./components/HelloEffect";
import Counter from "./components/Counter";
import UpdateTitle from "./components/UpdateTitle";
import Timer from "./components/Timer";
import Conditional from "./components/Conditional";
import FetchData from "./components/FetchData";
import FetchDataStateChange from "./components/FetchDataStateChange";

function App() {
  return (
    <>
      <HelloEffect />
      <Counter />
      <UpdateTitle />
      <Timer />
      <Conditional />
      <FetchData />
      <FetchDataStateChange />
    </>
  );
}

export default App;
