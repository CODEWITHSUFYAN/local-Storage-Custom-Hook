import React from "react";
import useLocalStorage from "./hooks/LocaleStotageHook.jsx";

function App() {
  const [name, setName] = useLocalStorage("username", "");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <h2>Hello , {name} </h2>
      <input
        type="text"
        onChange={handleChange}
        placeholder="Enter your name"
      />
      <p>Aap ka Name Page Refresh krna ka baad save hogayi ga Local Storage ma</p>
    </div>
  );
}

export default App;
