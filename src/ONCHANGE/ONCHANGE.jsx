import { useState } from "react"

function ONCHANGE(){

    const[pwd1,setPwd1] = useState("")

    const[pwd2,setPwd2] = useState("")

    const[same,setSame] = useState(true)

    function handlePwd1Change(event){
        setPwd1(event.target.value)
    }

    function handlePwd2Change(event){
        setPwd2(event.target.value)

        // if(pwd1 == event.target.value)
        // {
        //     setSame(true)
        // }
        // else{
        //     setSame(false)
        // }
    }

    function submissioncheck(event){

        event.preventDefault()
        if(pwd1 == pwd2)
        {
            setSame(true)
        }
        else{
            setSame(false)
        }
    }



    return(

        <>
            <form className="my-5" style={{width:"50%",margin:"auto"}}>
                <div className="mb-3">
                    <label for="exampleInputEmail1" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                    <label for="exampleInputPassword1" className="form-label">Password</label>
                    <input onChange={handlePwd1Change} type="password" className="form-control" id="exampleInputPassword1"/>
                </div>
                 <div className="mb-3">
                    <label for="exampleInputPassword1" className="form-label">Re- Type Password</label>
                    <input onChange={handlePwd2Change} type="password" className="form-control" id="exampleInputPassword1"/>
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                    <label className="form-check-label" for="exampleCheck1">Check me out</label>
                </div>
                { !same && <p>Passward does not match!</p>}
                <button onClick={submissioncheck} type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
    )
}

export default ONCHANGE