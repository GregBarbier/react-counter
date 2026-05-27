import "../src/App.css";
import { useState } from "react";
import "./components/ButtonMinus";
import "./components/ButtonPlus";
import ButtonMinus from "./components/ButtonMinus";

// REGLE SACREE N°1 de REACT :
// tout composant doit retourner une ET UNE SEULE balise html !
// REGLE SACREE N°2 de REACT :
// si vous voulez passer de l'html au JavaScript, alors il faudra utiliser des accolades : {}
const App = () => {
  const [counter, setCounter] = useState(0);
  console.log("ici =>", counter);
  return (
    <body>
      <header>
        <h1>React Counter</h1>
      </header>
      <main>
        {/* <ButtonMinus counter={counter} setCounter={setCounter} /> */}
        <p className={counter > 10 ? "red" : "green"}>{counter}</p>
        <ButtonPlus counter={counter} setCounter={setCounter} />
      </main>
      <footer></footer>
    </body>
  );
};

export default App;
