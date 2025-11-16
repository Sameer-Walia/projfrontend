import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Signup() 
{

    const [name, setname] = useState();
    const [phone, setphone] = useState();
    const [uname, setuname] = useState();
    const [pass, setpass] = useState();
    const [cpass, setcpass] = useState();
    const [terms, setterms] = useState(false);
    const [msg, setmsg] = useState();
    const [verrors, setverrors] = useState({});
    const [loading, setloading] = useState(false);
    const navi = useNavigate();

    async function onregister(e) 
    {
        e.preventDefault(); // it will pervent form from getting submit
        if(validateForm()===true)
        {
            if (terms === true) 
            {
                if (pass === cpass) 
                {
                    try 
                    {
                        setloading(true);
                        const reqdata = { name, phone, uname, pass }
                        const resp = await axios.post(`${process.env.REACT_APP_APIURL}/api/signup`, reqdata)
                    
                        if(resp.data.statuscode===1)
                        {
                            navi("/thanks")
                            toast.success("Signup Successfull , check your email to activate your account")
                        }
                        else if(resp.data.statuscode===2)
                        {
                            navi("/nothanks")
                            toast.warn("Signup Successfull , error while sending activation mail")
                        }
                        else if(resp.data.statuscode===0)
                        {
                            toast.warn(resp.data.msg)
                        }
                        else
                        {
                            toast.warn("Some Problem Occured")
                        }
                    }
                    catch (e) 
                    {
                        toast.error("Error Occured " + e.message)
                    }
                    finally
                    {
                        setloading(false)
                    }
                }
                else 
                {
                    toast.warning("Password and Confirm Password doesnot Match")
                }
            }
            else 
            {
                toast.warn("Please accept terms and condition")
            }
        }
    }

    // async function onregister(e) 
    // {
    //     e.preventDefault(); // it will pervent form from getting submit
    //     if(validateForm()===true)
    //     {
    //         if (terms === true) 
    //         {
    //             if (pass === cpass) 
    //             {
    //                 try 
    //                 {
    //                     setloading(true);
    //                     const reqdata = { name, phone, uname, pass }

    //                     const apiresp = await fetch(`${process.env.REACT_APP_APIURL}/api/signup`,
    //                         {
    //                             method:"post",
    //                             body:JSON.stringify(reqdata),
    //                             headers:{
    //                                 'Content-type':'application/json'
    //                             }
    //                         }
    //                     )
    //                     if(apiresp.ok)
    //                     {
    //                         const resp = await apiresp.json()
                    
    //                         if(resp.statuscode===1)
    //                         {
    //                             navi("/thanks")
    //                             toast.success("Signup Successfull , check your email to activate your account")
    //                         }
    //                         else if(resp.statuscode===2)
    //                         {
    //                             navi("/nothanks")
    //                             toast.warn("Signup Successfull , error while sending activation mail")
    //                         }
    //                         else if(resp.statuscode===0)
    //                         {
    //                             toast.warn(resp.msg)
    //                         }
    //                         else
    //                         {
    //                             toast.warn("Some Problem Occured")
    //                         }
    //                     }
    //                     else
    //                     {
    //                         toast.warn("Some Error Occured")
    //                     }
                        
    //                 }
    //                 catch (e) 
    //                 {
    //                     toast.error("Error Occured " + e.message)
    //                 }
    //                 finally
    //                 {
    //                     setloading(false)
    //                 }
    //             }
    //             else 
    //             {
    //                 toast.warning("Password and Confirm Password doesnot Match")
    //             }
    //         }
    //         else 
    //         {
    //             toast.warn("Please accept terms and condition")
    //         }
    //     }
    // }


    function validateForm()
    { 
        const errors = {};  
        if(name.length < 3)
        {
            errors.name = 'Name must be at least 3 characters long';
        }
        
        if (!/^\d{10}$/.test(phone)) {
            errors.phone = 'Phone must be a 10-digit number';
        }

        if (!/^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/.test(uname)) {
            errors.uname = 'Invalid email format';
        }

        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}/.test(pass)) 
        {
            errors.password = 'Password must contain at least 1 uppercase, 1 number, 1 special character, and be at least 6 characters long';
        }

        if (pass !== cpass) {
            errors.passmatch = 'Password and confirm password does not match';
        }

        if (terms !== true) {
            errors.terms = 'Please accept terms and conditions';
        }

        setverrors(errors);
        if (Object.keys(errors).length > 0) 
        {
            return false
        }      
        else
        {
            return true
        }          
    }

    // errors = {
    //     name: "Name must be at least 3 characters long",
    //     phone: "Phone must be a 10-digit number",
    //     terms: "Please accept terms and conditions"
    // }
    // setverrors(errors);
    // verrors = {
    //     name: "Name must be at least 3 characters long",
    //     phone: "Phone must be a 10-digit number",
    //     terms: "Please accept terms and conditions"
    // }


    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/"><span class="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Register Page</li>
                    </ol>
                </div>
            </div>

            <div className="register">
                <div className="container">
                    <h2>Register Here</h2>
                    <div className="login-form-grids">
                        <h5>profile information</h5>
                        <form name="form1" onSubmit={onregister}>
                            <input type="text" name="pname" placeholder="First Name..." required minLength="3" onChange={(e) => setname(e.target.value)} />
                            {verrors.name?<span>{verrors.name}</span>:null}<br />

                            <input type="tel" name="phone" placeholder="Phone..." required minLength="10" maxLength="10" onChange={(e) => setphone(e.target.value)} />
                            {verrors.phone?<span>{verrors.phone}</span>:null}


                            <h6>Login information</h6>
                            <input type="email" name="un" placeholder="Email Address(Username)" required onChange={(e) => setuname(e.target.value)} />
                            {verrors.uname?<span>{verrors.uname}</span>:null}

                            
                            <input type="password" name="passd" placeholder="Password" required=" "  onChange={(e) => setpass(e.target.value)}   />
                            {verrors.password?<span>{verrors.password}</span>:null}


                            <input type="password" name="cpass" placeholder="Password Confirmation" required=" " onChange={(e) => setcpass(e.target.value)} />
                            {verrors.passmatch?<span>{verrors.passmatch}</span>:null}


                            <div className="register-check-box">
                                <div className="check">
                                    <label className="checkbox">
                                        <input type="checkbox" name="cbx1" onChange={(e) => setterms(e.target.checked)} /><i> </i>I accept the terms and conditions
                                    </label>
                                    {verrors.terms?<span>{verrors.terms}</span>:null}
                                </div>
                            </div>

                            {
                                loading? 
                                <div className="loader-container">
                                    <img src="images/loader.gif" alt="loader" className="loader" />
                                </div>:<input type="submit" name="btn" value="Register" />
                            }
                            {msg}

                        </form>
                    </div>
                    <div className="register-home">
                        <Link to="/">Home</Link>
                    </div>
                </div>
            </div>

        </>
    )
}
export default Signup;