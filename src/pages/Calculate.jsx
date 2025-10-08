import { useRef, useState } from "react"
import Btn from "./components/Btn"

const Calculate = () => {
  const form = useRef()
  const [value, setValue] = useState(0)
  const [Input, setInput] = useState("")


  return (
    <>

      <div className="mt-10">
        <h1 className="text-3xl md:text-7xl text-center  font-bold  mb-4">CALCULATOR </h1>
        <div className="border-7 rounded-t-3xl rounded-b-3xl md:w-150 mx-auto  flex flex-col gap-3 font-bold">
          <div className="border-3 m-3 p-3">
            <div className="  flex flex-col text-xl justify-between  h-20 border-3 ml-2 mt-2 text-end">
              <span className="text-3xl">{value} </span>
              <form className="text-start " >
                <input type="text" ref={form} className="overflow-x-hidden text-start w-full " value={Input} onChange={(e) => setInput(form.current.value)} />
              </form>
            </div>
          </div>
          <Btn Input={Input} setInput={setInput} value={value} setValue={setValue} form={form} />


        </div>
      </div >
    </>
  )
}

export default Calculate