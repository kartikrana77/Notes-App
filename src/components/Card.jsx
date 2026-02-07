import { useState } from "react";

const App = () => {
  const [a, seta] = useState("");
  const [b, setb] = useState("");
  const [c, setc] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    let copyTask = [...c];
    copyTask.push({ a, b });
    setc(copyTask);
    seta("");
    setb("");
  };

  const deleteNotes = (idx) =>{
    let copyTask = [...c];
    copyTask.splice(idx,1);
    setc(copyTask);
  }
  return (
    <div className=" lg:min-h-screen md:min-h-[130vh] min-h-[130vh] md:justify-center justify-center bg-black text-white flex flex-col lg:justify-between pt-8">
      <div className="p-8">
        <h1 className="font-semibold text-xl mb-5 text-white">Your Notes</h1>
        <div className="flex flex-wrap gap-4">
          {c.map((elem, idx) => {
            return (
              <div
                key={idx}
                className=" relative h-50 w-40 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover rounded-2xl py-7 px-4 text-black flex flex-col justify-between"
              >
                <div>
                <h2 className="font-bold text-2xl mb-2 ">{elem.a}</h2>
                <p className="text-gray-600">{elem.b}</p>
                </div>
                <button onClick={()=>{
                  deleteNotes(idx);
                }} className="bg-red-500 w-full text-white font-semibold mt-17 rounded-2xl cursor-pointer hover:bg-red-400 active:bg-red-200 active:scale-95 duration-200 ease-in">Delete</button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex p-10 flex-col gap-4 w-full"
        >
          <input
            type="text"
            placeholder="Enter Task Heading"
            className="px-5 py-2 border-2 rounded outline-none font-medium "
            value={a}
            onChange={(e) => {
              seta(e.target.value);
            }}
          />
          <textarea
            placeholder="Enter Details"
            className="px-5 h-30 py-2 border-2 rounded  outline-none font-medium"
            value={b}
            onChange={(e) => {
              setb(e.target.value);
            }}
          />

          <button className=" text-black px-5 py-2  bg-white  outline-none font-medium hover:bg-amber-500 active:bg-black duration-150 ease-in">
            Add Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;