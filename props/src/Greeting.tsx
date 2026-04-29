import { Fragment } from "react/jsx-runtime"

interface GreetingProps {
  name: string
  message: string
}

function Greeting({ name =  "kausik", message="text Message" }: GreetingProps) {
  return (
    <Fragment>
      <h2>Hello, {name}!</h2>
      <p>{message}</p>
    </Fragment>
  )
}

export default Greeting
