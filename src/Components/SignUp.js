import React, { useState } from 'react'

function SignUp() {
    const [name, setName] = useState("");
    const [ password, setPassword ] = useState("");

  return (
    <div className='row d-flex'>
        <div className='col-12 col-md-3'></div>
        <div className='col-12 col-md-6'>
            <div className="card text-white bg-primary mb-3" style={{ maxWidth: "20rem" }}>
                <div className="card-header">
                    <h2>Sign Up</h2>
                </div>
                <div className="card-body">
                    <div className='row d-flex'>
                        <div className='col-12 col-md-3'>
                            <label>Name</label>
                        </div>
                        <div className='col-12 col-md-9'>
                            <input onChange={(e) => setName(e.target.value)} placeholder='Name of the user' />
                        </div>
                    </div>
                    <div className='row d-flex'>
                        <div className='col-12 col-md-3'>
                            <label>Password</label>
                        </div>
                        <div className='col-12 col-md-9'>
                            <input onChange={(e) => setPassword(e.target.value)} placeholder='Password for the provided name' />
                        </div>
                    </div>
                    <div className='row d-flex'>
                        <div className='col-12 col-md-3'>
                            <button className='btn btn-primary'>Sign Up</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-12 col-md-3'></div>
    </div>
  )
}

export default SignUp