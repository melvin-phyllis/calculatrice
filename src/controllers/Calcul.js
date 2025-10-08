import { evaluate } from "mathjs"


const Calcul = (Input, setValue,setIpunt) => {
  try {
    console.log("a")
    evaluate(Input) == Infinity ? setValue("ERROR!") : setValue(evaluate(Input))
    
  } catch (error) {
    setValue("ERROR!")
  }
  finally{
    setIpunt("0")
  }
}

export default Calcul