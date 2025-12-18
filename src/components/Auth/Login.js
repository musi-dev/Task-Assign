import axios from 'axios'
import React, { useState } from 'react'

const Login = ({ handleLogin, handleName }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = async (e) => {
        e.preventDefault()
        // handleLogin(email, password)
        await axios.post("http://localhost:4000/api/login", { email: email, password: password })
            .then((data) => {console.log(data.data.datas[0]); handleLogin(data.data.datas[0].role); handleName(data.data.datas[0].name);  alert("anything") })
            .catch((err) => { alert("error") })

        setEmail("")
        setPassword("")
    }

    return (
        <div className='login-wrapper'>
            <div className='login-box'>
                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='login-form'
                >
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                        className='login-input' type="email" placeholder='Enter your email'
                    />
                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required
                        className='login-input' type="password" placeholder='Enter password'
                    />
                    <button className='login-btn'>Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login
