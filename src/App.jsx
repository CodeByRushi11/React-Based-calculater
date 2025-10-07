import { useState } from "react";
import DisplayInput from "./Component/DisplayInput";
import Buttons from "./Component/Buttons";

const App = () => {
  const [calVal, setCalVal] = useState("");

  const handleOnButtonClick = (value) => {
    switch (value) {
      case "C":
        setCalVal("");
        break;

      case "=":
        setCalVal(eval(calVal).toString());
        break;

      case "%":
        setCalVal((parseFloat(calVal) / 100).toString());
        break;

      case "x²":
        setCalVal(Math.pow(parseFloat(calVal), 2).toString());
        break;

      case "backspace":
        setCalVal(calVal.slice(0, -1));
        break;

      default:
        setCalVal(calVal + value);
    }
  };

  return (
    <div className="flex justify-center bg-black text-gray-400 h-screen">
      <div className="mt-3">
        <DisplayInput displayValue={calVal} />
        <Buttons onButtonClick={handleOnButtonClick} />
      </div>
    </div>
  );
};

export default App;
