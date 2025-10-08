import Calcul from "../../controllers/Calcul"
import Resetresul from "../../controllers/Resetresul"
import Restinput from "../../controllers/Restinput"
import Update from "../../controllers/Update"

const Btn = ({ setInput,Input, setValue }) => {
  return (
    <>
      <div className="bg-gray-700 border-t-4 border-b-4 my-5 p-5 text-2xl gap-5 flex flex-col">
        <div className="grid grid-cols-4 gap-3">
          <button className="col-end-5 btn btn-warning text-black rounded-2xl  p-2 border-2 text-center cursor-pointer hover:bg-yellow-200 hover:text-black" onClick={() => Update("/", Input, setInput)}>/</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <button className="col-end-5 text-black rounded-2xl btn btn-warning p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("%", Input, setInput)}>%</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("7", Input, setInput)}>7</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("8", Input, setInput)}>8</button>
          <button className="text-black rounded-xl p-2 border-2 text-center cursor-pointer btn hover:bg-gray-200 hover:text-black" onClick={() => Update("9", Input, setInput)}>9</button>
          <button className="text-black rounded-2xl btn btn-warning p-2 border-2 text-center cursor-pointer hover:bg-yellow-200 hover:text-black" onClick={() => Update("*", Input, setInput)}>X</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("4", Input, setInput)}>4</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("5", Input, setInput)}>5</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("6", Input, setInput)}>6</button>
          <button className="text-black rounded-2xl btn p-2 btn-warning border-2 text-center cursor-pointer hover:bg-yellow-200 hover:text-black" onClick={() => Update("-", Input, setInput)}>-</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("1", Input, setInput)}>1</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("2", Input, setInput)}>2</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("3", Input, setInput)}>3</button>
          <button className="text-black rounded-2xl btn p-2 border-2 btn-warning text-center cursor-pointer hover:bg-yellow-200 hover:text-black" onClick={() => Update("+", Input, setInput)}>+</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-gray-200 hover:text-black" onClick={() => Update("0", Input, setInput)}>0</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-red-300 btn-error hover:text-black" onClick={() => Resetresul(setValue)}>RESET RESULT</button>
          <button className="text-black rounded-2xl btn p-2 border-2 text-center cursor-pointer hover:bg-red-300 btn-error hover:text-black" onClick={() => Restinput(setInput)}>RESET INPUT</button>
          <button className="text-black rounded-2xl btn p-2 border-2 btn-warning text-center cursor-pointer hover:bg-yellow-200 hover:text-black" onClick={() => Calcul(Input, setValue, setInput)}>=</button>
        </div>
      </div>
    </>
  )
}

export default Btn