import React from "react";

const DisplayInput = ({ displayValue }) => {
  return (
    <>
      <input
        placeholder="0"
        className=" w-full  p-[10px] border border-gray-700 text-right focus:outline-none"
        value={displayValue}
        readOnly
      />
    </>
  );
};

export default DisplayInput;
