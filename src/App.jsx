import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, settitle] = useState("");
  const [dets, setdets] = useState("");

  const [task, settask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    const copytask = [...task];

    copytask.push({ title, dets });

    settask(copytask);

    console.log(task);

    settitle("");
    setdets("");
  };

  const deletenote = (idx) => {
    const copytask = [...task];
    // console.log(copytask[idx]);
    copytask.splice(idx, 1);

    settask(copytask);
  };

  return (
    <div className="h-screen bg-black  ">
      <form
        onSubmit={(e) => {
          submithandler(e);
        }}
        className="flex justify-between   gap-2 flex-col items-start p-10  "
      >
        <h1 className="bg-green-500 font-bold text-3xl rounded text-white w-full text-center">
          Add Notes
        </h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className=" px-5 p-2 w-full font-medium text-white border-amber-50 border-2 rounded"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        <textarea
          type="text"
          placeholder="Write Details"
          className=" px-5 p-5 w-full border-amber-50 text-white border-2 font-medium  rounded"
          value={dets}
          onChange={(e) => {
            setdets(e.target.value);
          }}
        />

        <button className="bg-white active:scale-95 w-full text-black font-bold rounded-2xl ">
          Add Notes
        </button>
      </form>

      <div className=" flex flex-wrap gap-5  p-5 ">
        <h1 className="text-xl rounded font-bold bg-amber-500 w-full text-center ">
          Recent Notes
        </h1>
        {task.map(function (elem, idx) {
          return (
            <div
              key={idx}
              className="  p-1 flex justify-between flex-col relative h-40 w-30 bg-cover bg-[url('https://imgs.search.brave.com/t7t6y8AZKnJt8foJt40LFZCUf70uaOFjWnu2SekcKkY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTEv/Mjg2Lzk2My9zbWFs/bC93aGl0ZS1ub3Rl/LWJvb2stcGFwZXIt/cG5nLnBuZw')] rounded"
            >
              <div>
                <h3 className=" text-center border-t border-gray-400  leading-tight text-l font-bold wrap-break-word p-2">
                  {elem.title}
                </h3>
                <p className="  text-xs border-t border-gray-400  leading-tight text-black-400 p-2 wrap-break-word">
                  {elem.dets}
                </p>
              </div>

              <button
                className="border-amber-600 bg-red-600 text-white font-bold rounded cursor-pointer active:scale-95"
                onClick={() => {
                  deletenote(idx);
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
