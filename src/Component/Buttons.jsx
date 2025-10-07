import BackSvg from "../assets/Back.svg";

const buttonLabels = [
  { label: "C", value: "C" },
  { label: "%", value: "%" },
  { label: "x²", value: "x²" },
  {
    label: <img src={BackSvg} alt="backspace" className="w-4 h-4 inline" />,
    value: "backspace",
  },
  { label: "7", value: "7" },
  { label: "8", value: "8" },
  { label: "9", value: "9" },
  { label: "*", value: "*" },
  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6", value: "6" },
  { label: "-", value: "-" },
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "+", value: "+" },
  { label: "/", value: "/" },
  { label: "0", value: "0" },
  { label: ".", value: "." },
  { label: "=", value: "=" },
];

const Buttons = ({ onButtonClick }) => {
  const buttonClass =
    "px-10 py-2 my-1 rounded-none hover:bg-gray-800 border border-gray-700 active:bg-gray-700";

  return (
    <div className="grid grid-cols-4 gap-2">
      {buttonLabels.map((btn, index) => (
        <button
          key={index}
          className={buttonClass}
          onClick={() => onButtonClick(btn.value)}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
