import React ,{useRef,useEffect} from 'react'
import Input from './Input.jsx'
function Login() {
    const emailRef = useRef('')
    useEffect(()=>{
        emailRef.current?.focus();

    },[])
  return (
    <div>
      <Input ref={emailRef}
        type="text"
        label="Email"
        className="border border-yellow-400"
        placeholder="Enter Email"
      />
    </div>
  )
}

export default Login
