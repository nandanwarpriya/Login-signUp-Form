import React, { useState } from 'react';

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={isLogin ? "" : 'active'} onClick={() => setIsLogin(false)}>Sign Up</button>
                </div>
                {isLogin ? <>
                    <div className="form">
                        <h2>Login Form</h2>
                        <input type="text" placeholder="Email Address" />
                        <input type="text" placeholder="Password" />
                        <a href="#">Forgot Password?</a>
                        <button>Login</button>
                        <p>Not a member? <a href="#" onClick={() => setIsLogin(false)}>Signup now</a></p>
                    </div>
                </> :
                    <>
                        <div className="form">
                            <h2>Signup Form</h2>
                            <input type="text" placeholder="Email Address" />
                            <input type="text" placeholder="Password" />
                            <input type="text" placeholder="Confirm Password" />
                            <button>Sign Up</button>
                        </div>
                    </>}

            </div>
        </div>
    )
}

export default AuthForm;
