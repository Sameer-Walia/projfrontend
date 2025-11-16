import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function ContactUs2() {

    const [uname, setuname] = useState();
    const [phone, setphone] = useState();
    const [email, setemail] = useState();
    const [message, setmessage] = useState();
    const [loading, setloading] = useState(false);
    const navi = useNavigate();
    const [captchaToken, setcaptchaToken] = useState(null);
    const recaptchaWidgetId = useRef(null)

    useEffect(()=>
    {
        if (window.grecaptcha)   // ready made library function
        {
            window.grecaptcha.ready(() =>    // run code after library is ready
            {
                try 
                {
                    window.grecaptcha.reset(); // reset if already rendered
                } 
                catch (e) 
                {
                    // first time, so just ignore , ignore on first load (nothing to reset)
                }
                
                window.grecaptcha.render("recaptcha-container",
                {
                    sitekey:"6LfERsgrAAAAALuRJGrIb-al3osvxot0jCNfyLgU",
                    callback: (token) => {setcaptchaToken(token) ; console.log(token)},
                    'expired-callback': () => setcaptchaToken(null),
                })
            });
        }
    },[])

    // below useeffect is of sir code and upper is mine with help of chatgpt 

    // Best practice in production:
    // Load script in index.html like:
    // <script src="https://www.google.com/recaptcha/api.js?render=explicit" async defer></script>
    // Then use upper useeffect with grecaptcha.ready, because that’s the supported and recommended method.

    // useEffect(()=>
    // {
    //     window.onloadCallback=()=>   // ready made function
    //     {
    //         if(window.grecaptcha && recaptchaWidgetId.current===null)
    //         {
    //             recaptchaWidgetId.current = window.grecaptcha.render("recaptcha-container",
    //             {
    //                 sitekey:"6LfERsgrAAAAALuRJGrIb-al3osvxot0jCNfyLgU",
    //                 callback: (token) => {setcaptchaToken(token) ; console.log(token)},
    //                 'expired-callback': () => setcaptchaToken(null),
    //             })
    //         }
    //     }

    //     if(window.grecaptcha && recaptchaWidgetId.current===null)
    //     {
    //         window.onloadCallback()
    //     }

    // },[])


    async function onsend(e) 
    {
        e.preventDefault()
        if (sessionStorage.getItem("userdata") === null) 
        {
            
            navi("/login")
            toast.error("please login to access the page")
        }
        else
        {
            if(captchaToken!==null)
            {
                const data = {uname , phone, email , message , captchaToken}
                try 
                {
                    setloading(true);
                    const resp = await axios.post(`${process.env.REACT_APP_APIURL}/api/ContactUs` , data)
                    if (resp.data.statuscode === 0) 
                    {
                        toast.warning("Error sending message , try again");
                    }
                    else if (resp.data.statuscode === 1) 
                    {
                        toast.success("Message submitted successfully. We will revert back in 24 hours")  
                        setuname("") 
                        setphone("") 
                        setemail("") 
                        setmessage("") 
                    }
                    else 
                    {
                        toast.error("Some Problem Occured")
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
                toast.error("Please complete Captcha Verification")
            }
        }
       
    }

    useEffect(() => {
        document.title = "Contact Us";
    }, []);



    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Contact-Us</li>
                    </ol>
                </div>
            </div>

            <div class="about">
                <div class="w3_agileits_contact_grids">
                    <div class="col-md-6 w3_agileits_contact_grid_left">
                        <div class="agile_map">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.3905851087434!2d-34.90500565012194!3d-8.061582082752993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab18d90992e4ab%3A0x8e83c4afabe39a3a!2sSport+Club+Do+Recife!5e0!3m2!1sen!2sin!4v1478684415917" style={{ border: 0 }}></iframe>
                        </div>
                        <div class="agileits_w3layouts_map_pos">
                            <div class="agileits_w3layouts_map_pos1">
                                <h3>Contact Info</h3>
                                <p>1234k Avenue, 4th block, New York City.</p>
                                <ul class="wthree_contact_info_address">
                                    <li><i class="fa fa-envelope" aria-hidden="true"></i><a href="mailto:info@example.com">info@example.com</a></li>
                                    <li><i class="fa fa-phone" aria-hidden="true"></i>+(0123) 232 232</li>
                                </ul>
                                <div class="w3_agile_social_icons w3_agile_social_icons_contact">
                                    <ul>
                                        <li><a href="#" class="icon icon-cube agile_facebook"></a></li>
                                        <li><a href="#" class="icon icon-cube agile_rss"></a></li>
                                        <li><a href="#" class="icon icon-cube agile_t"></a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 w3_agileits_contact_grid_right">
                        <h2 class="w3_agile_header">Leave a<span> Message</span></h2>

                        <form name="contactform" onSubmit={onsend} >
                            <span class="input input--ichiro">
                                <input class="input__field input__field--ichiro" type="text" id="input-25" name="Name" placeholder=" " required onChange={(e)=>setuname(e.target.value)} value={uname} />
                                <label class="input__label input__label--ichiro" for="input-25">
                                    <span class="input__label-content input__label-content--ichiro">Your Name</span>
                                </label>
                            </span>
                             <span class="input input--ichiro">
                                <input class="input__field input__field--ichiro" type="tel" id="input-27" name="Number" placeholder=" " required onChange={(e)=>setphone(e.target.value)} value={phone} maxlength="10" minlength="10" />
                                <label class="input__label input__label--ichiro" for="input-27">
                                    <span class="input__label-content input__label-content--ichiro">Your Phone Number</span>
                                </label>
                            </span>
                            <span class="input input--ichiro">
                                <input class="input__field input__field--ichiro" type="email" id="input-26" name="Email" placeholder=" " required onChange={(e)=>setemail(e.target.value)} value={email}/>
                                <label class="input__label input__label--ichiro" for="input-26">
                                    <span class="input__label-content input__label-content--ichiro">Your Email</span>
                                </label>
                            </span>
                            <textarea name="Message" value={message} placeholder="Your message here..." required onChange={(e)=>setmessage(e.target.value)}></textarea>

                            <div className="address">
                                <div id="recaptcha-container"></div>
                            </div>
                            
                            {
                                loading? 
                                <div className="loader-container">
                                    <img src="images/loader.gif" alt="loader" className="loader" />
                                </div>:<input type="submit" value="Submit"   />
                            }
                        </form>
                    </div>
                    <div class="clearfix"> </div>
                </div>
            </div>

        </>
    )
}
export default ContactUs2;