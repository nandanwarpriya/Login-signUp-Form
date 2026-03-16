import React, { useState } from 'react';

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);

    const[email, setEmail] = useState("");
    const[password,setPassword]=useState("");
    const[confirmPassword, setConfirmPassword] =useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!email || !password){
            alert("Please fill all fields");
            return;
        }

        if(!isLogin && password !== confirmPassword){
            alert("Password do not match");
            return;
        }

        if(isLogin){
            console.log("Login Data:", email,password);
        }else{
            console.log("Signup Data:", email, password);
        }
    }

    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={isLogin ? "" : 'active'} onClick={() => setIsLogin(false)}>Sign Up</button>
                </div>
                <form className='form' onSubmit={handleSubmit}>
                    <h2>{isLogin ? "Login Form" : "Signup Form"}</h2>
                    
                    <input 
                    type="email"
                    placeholder='Email Address'
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    />

                    <input
                    type="password"
                    placeholder='Password'
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    />
                    {!isLogin && (
                        <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e)=>setConfirmPassword(e.target.value)}
                        />
                    )}

                    <button type="submit">
                        {isLogin ? "Login" : "Sign Up"}
                    </button>

                    {isLogin && (
                        <p>Not a member?
                            <a href="#" onClick={(e)=>{
                                e.preventDefault();
                                setIsLogin(false)}}>
                                    Signup now
                            </a>
                        </p>
                    )}
                </form>
                
            </div>
        </div>
    )
}

export default AuthForm;
