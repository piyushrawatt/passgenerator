import React, { useCallback, useEffect, useState } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numAllow, setNumAllow] = useState(true);
  const [charAllow, setCharAllow] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";

    if (numAllow) str += "0123456789";
    if (charAllow) str += "!@#$%^&*()_+-=[]{}|;:',.<>?/";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }

    setPassword(pass);
  }, [length, numAllow, charAllow]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Password copied!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-700">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          🔐 Password Generator
        </h1>

        <div className="flex mb-6">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 p-3 rounded-l-lg bg-white text-black outline-none text-lg"
          />

          <button
            onClick={copyPassword}
            className="bg-blue-600 hover:bg-blue-700 px-6 text-white font-semibold rounded-r-lg transition"
          >
            Copy
          </button>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-white mb-2">
            <span>Password Length</span>
            <span>{length}</span>
          </div>

          <input
            type="range"
            min={6}
            max={30}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-4 text-white">

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={numAllow}
              onChange={() => setNumAllow((prev) => !prev)}
              className="w-5 h-5"
            />
            Include Numbers
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={charAllow}
              onChange={() => setCharAllow((prev) => !prev)}
              className="w-5 h-5"
            />
            Include Special Characters
          </label>

        </div>

       
        <button
          onClick={generatePassword}
          className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-300"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;