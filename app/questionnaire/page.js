"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";
import { Box, Paper, Typography } from "@mui/material";
import Image from "next/image";
import greenBack from "/public/images/problems/green.png"
import Link from "next/link";
import { useRouter } from 'next/navigation'

export default function Questions() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    setValue,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    mode: "onTouched",
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState(false);
console.log(isSuccess, message)
  // Please update the Access Key in the .env
  const apiKey =
    process.env.PUBLIC_ACCESS_KEY || "c53a4c3d-359b-4072-bf7e-c616a9c21097";

  const { submit: onSubmit } = useWeb3Forms({
    access_key: apiKey,
    settings: {
      from_name: "TwoPaths Website Enquiry",
      subject: "New Contact Message from your Website",
    },
    onSuccess: (msg, data) => {
      setIsSuccess(true);
      setMessage(msg);
      reset();
      router.push('https://calendly.com/twolifepath')
    },
    onError: (msg, data) => {
        console.log(msg, data)
      setIsSuccess(false);
      setMessage(msg);
    },
  });

  return (
    <Box>

    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
            marginTop: '10px',
          width: "97vw",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: '#e6ffe6',
          marginBottom: '30px',
          borderRadius: '30px'
        }}
      >
        <Box sx={{padding: '0px' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="my-10">
            <input
              type="checkbox"
              id=""
              className="hidden"
              style={{ display: "none" }}
              {...register("botcheck")}
            >
            </input>
            <Typography align = 'center' fontSize = '30px' fontWeight={700} sx = {{width: '95vw', lineHeight: '60px'}} >
            Stop the guess work
            <br></br>
            Your path to health starts with Root Cause Analysis
                </Typography>
            <Typography align = 'center' fontSize = '40px' fontWeight={900} sx = {{width: '95vw', lineHeight: '60px'}} >
                Has every doctor dismissed your symptoms as all in your head?
                </Typography>
                <Typography align = 'center' fontSize = '40px' fontWeight={900} sx = {{color: 'green'}}>
                You are not alone.
                </Typography>
                <Typography align = 'center' fontSize = '22px' fontWeight={600} sx = {{width: '95vw'}}>
                Most of our clients have been there too. We listen, uncover the root cause, and address real suffering, instead of just giving you band-aid solutions.
                </Typography>
                <Typography align = 'center' fontSize = '26px' fontWeight={600} sx = {{width: '95vw', marginTop: '30px'}}>
Lets get started
                </Typography>
                <Box>
                <Box sx = {{display: 'flex',flexDirection: 'column', alignItems: 'center', justifyContent:'center'}}>
            <div className="mb-5 required:text-red-600">
                <Typography fontSize = '24px' align = 'center' sx= {{marginTop: '30px'}}>
                    1. Please enter your Full Name
                </Typography>
              <input
                type="text"
                placeholder="Full Name"
                autoComplete="false"
                style={{height: '40px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 required:text-red-600 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900   focus:ring-4  ${
                  errors.name
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("name", {
                  required: "Full name is required",
                  maxLength: 80,
                })}
              />
              {errors.name && (
                <div className="mt-1 text-red-600">
                  <small>{errors.name.message}</small>
                </div>
              )}
            </div>

            <div className="mb-5 re" >
              {/* <label htmlFor="email_address" className="sr-only" style ={{marginLeft: '20px'}}>
                Email Address
              </label> */}
              <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    2. Please enter your email address
                </Typography>
              <input
                id="email_address"
                type="email"
                placeholder="Email Address"
                style={{height: '40px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                name="email"
                autoComplete="false"
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900   focus:ring-4  ${
                  errors.email
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("email", {
                  required: "Enter your email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Please enter a valid email",
                    backgroundColor: '#e6ffe6'
                  },
                })}
              />
              {errors.email && (
                <div className="mt-1 text-red-600">
                  <small>{errors.email.message}</small>
                </div>
              )}
            </div>

            <div className="mb-3">
            <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    3. How long have you been sick for? Please list your top symptoms.
                </Typography>
              <textarea
                name="message"
                placeholder="Your Message"
                style={{height: '100px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white dark:placeholder:text-gray-200 dark:bg-gray-900   rounded-md outline-10  h-36 focus:ring-4  ${
                  errors.message
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("how long have you been sick for", {
                  required: "Enter your Message",
                })}
              />
              {errors.message && (
                <div className="mt-1 text-red-600">
                  {" "}
                  <small>{errors.message.message}</small>
                </div>
              )}
            </div>

            <div className="mb-5 required:text-red-600">
                <Typography fontSize = '24px' align = 'center' >
                    4. How old are you ?
                </Typography>
              <input
                type="text"
                placeholder="Age"
                autoComplete="false"
                style={{height: '40px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 required:text-red-600 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900   focus:ring-4  ${
                  errors.age
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("age", {
                  required: "Age is required",
                  maxLength: 80,
                })}
              />
              {errors.age && (
                <div className="mt-1 text-red-600">
                  <small>{errors.age.message}</small>
                </div>
              )}
            </div>

            <div className="mb-3">
            <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    5. What does your ideal future look like ?
                </Typography>
              <textarea
                name="future"
                placeholder="Your message here"
                style={{height: '100px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white dark:placeholder:text-gray-200 dark:bg-gray-900   rounded-md outline-10  h-36 focus:ring-4  ${
                  errors.future
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("what does your ideal future look like", {
                  required: "Enter your Message",
                })}
              />
              {errors.future && (
                <div className="mt-1 text-red-600">
                  {" "}
                  <small>{errors.future.message}</small>
                </div>
              )}
            </div>

            <div className="mb-5 required:text-red-600">
                <Typography fontSize = '24px' align = 'center' >
                    6. On a scale of 1-10 : 10 being ready for a change and 1 being not ready at all - where would you say your currently at ?
                </Typography>
              <input
                type="text"
                placeholder="Enter a number from 1 to 10"
                autoComplete="false"
                style={{height: '40px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 required:text-red-600 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900   focus:ring-4  ${
                  errors.age
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("how ready for change are you", {
                  required: "A number is required",
                  maxLength: 80,
                })}
              />
              {errors.change && (
                <div className="mt-1 text-red-600">
                  <small>{errors.change.message}</small>
                </div>
              )}
            </div>

            <div className="mb-3">
            <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    7. What makes you a good fit to work with us ( we have alimited amout of spaces)
                </Typography>
              <textarea
                name="goodFit"
                placeholder="Your message here"
                style={{height: '100px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white dark:placeholder:text-gray-200 dark:bg-gray-900   rounded-md outline-10  h-36 focus:ring-4  ${
                  errors.future
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("what makes you a good fit", {
                  required: "Enter your Message",
                })}
              />
              {errors.goodFit && (
                <div className="mt-1 text-red-600">
                  {" "}
                  <small>{errors.goodFit.message}</small>
                </div>
              )}
            </div>

            <div className="mb-3">
            <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    8. What other solutions have you tried in the past to fix your issues
                </Typography>
              <textarea
                name="what other solutions have you tried"
                placeholder="Your message here"
                style={{height: '100px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white dark:placeholder:text-gray-200 dark:bg-gray-900   rounded-md outline-10  h-36 focus:ring-4  ${
                  errors.future
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("otherSolutions", {
                  required: "Enter your Message",
                })}
              />
              {errors.otherSolutions && (
                <div className="mt-1 text-red-600">
                  {" "}
                  <small>{errors.otherSolutions.message}</small>
                </div>
              )}
            </div>

            <div className="mb-3">
            <Typography fontSize = '24px' align = 'center' sx= {{}}>
                    9. What do you think is missing from your recovery
                </Typography>
              <textarea
                name="missing"
                placeholder="Your message here"
                style={{height: '100px', fontSize: '22px', borderRadius: '30px', paddingLeft: '10px', borderWidth: '2px', borderColor: 'green', marginTop: '10px'}}
                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white dark:placeholder:text-gray-200 dark:bg-gray-900   rounded-md outline-10  h-36 focus:ring-4  ${
                  errors.future
                    ? "border-red-600 focus:border-red-600 ring-red-100 dark:ring-0"
                    : "border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0"
                }`}
                {...register("what do you think is missing from your recovery", {
                  required: "Enter your Message",
                })}
              />
              {errors.missing && (
                <div className="mt-1 text-red-600">
                  {" "}
                  <small>{errors.missing.message}</small>
                </div>
              )}
            </div>

            {/* <div>
            <label>Interests</label>
<input type="checkbox" id="coding" name="interest" value="coding" />
<input type="checkbox" id="music" name="interest" value="music" />
            </div> */}

            <div className="mb-5 required:text-red-600">
                <Typography fontSize = '24px' align = 'center' sx= {{marginTop: '30px'}}>
                    10. How soon would you want to get started?
                </Typography>
                <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'time'
                value = 'asap'
                style={{height: '30px', fontSize: '30px'}}
                {...register("Get started: ASAP"
                )}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> As soon as possible</Typography>
              </Box>
              <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'time'
                value = '3 Months'
                style={{height: '30px', fontSize: '30px'}}
                {...register("get started: 3Months")}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> 3 Months</Typography>
              </Box>
              <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'time'
                value = '6 Months'
                style={{height: '30px', fontSize: '30px'}}
                {...register("get started: 6Months")}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> 6 Months</Typography>
              </Box>
              {errors.name && (
                <div className="mt-1 text-red-600">
                  <small>{errors.name.message}</small>
                </div>
              )}
            </div>

            <div className="mb-5 required:text-red-600" style = {{width: '70vw'}}>
                <Typography fontSize = '24px' align = 'center' sx= {{marginTop: '30px'}}>
                    11. What amount would you be willing to invest in your health if you knew you could fully recover and do you have access to the funds? 
                </Typography>
                <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'money'
                value = '500'
                style={{height: '30px', fontSize: '30px'}}
                {...register("how much will you spend: 500"
                )}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> 500</Typography>
              </Box>
              <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'money'
                value = '1000'
                style={{height: '30px', fontSize: '30px'}}
                {...register("how much will you spend: 1000")}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> 1000</Typography>
              </Box>
              <Box sx = {{display: 'flex', alignItems: 'center'}}>
              <input
                type="checkbox"
                name = 'money'
                value = '5000'
                style={{height: '30px', fontSize: '30px'}}
                {...register("how much will you spend: 5000")}
              />
              <Typography fontSize = '22px' sx = {{marginLeft: '20px'}}> 5000</Typography>
              </Box>
              {errors.name && (
                <div className="mt-1 text-red-600">
                  <small>{errors.name.message}</small>
                </div>
              )}
            </div>

            {/* <Link href = 'https://calendly.com/twolifepath'> */}
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
            <button
            style = {{color: 'white', background: 'green', borderRadius: '30px', padding: '20px', width: '40vw', marginTop: '50px', marginBottom: '30px'}}
              type="submit"
              className="w-full py-4 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black "
            >
              {isSubmitting ? (
                <svg
                  className="w-5 h-5 mx-auto text-white dark:text-black animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
<Box>
                <Typography fontSize = '22px' fontWeight={700}>
Schedule Your Call Now! (There are limited spots)
                </Typography >
                <Typography fontSize = '16px'>
                On this short call well discuss the answers you have subitted on your application, chat about your situation and if youll be a good fit to work with us 
                                </Typography>
                                </Box>
                
              )}
            </button>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            <button
            style = {{color: 'white', background: 'green', borderRadius: '30px', padding: '20px', width: '90vw', marginTop: '50px', marginBottom: '30px'}}
              type="submit"
              className="w-full py-4 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black "
            >
              {isSubmitting ? (
                <svg
                  className="w-5 h-5 mx-auto text-white dark:text-black animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
<Box>
                <Typography fontSize = '22px' fontWeight={700}>
Schedule Your Call Now! (There are limited spots)
                </Typography >
                <Typography fontSize = '16px'>
                On this short call well discuss the answers you have subitted on your application, chat about your situation and if youll be a good fit to work with us 
                                </Typography>
                                </Box>
                
              )}
            </button>
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
            <button
            style = {{color: 'white', background: 'green', borderRadius: '30px', padding: '20px', width: '70vw', marginTop: '50px', marginBottom: '30px'}}
              type="submit"
              className="w-full py-4 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black "
            >
              {isSubmitting ? (
                <svg
                  className="w-5 h-5 mx-auto text-white dark:text-black animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
<Box>
                <Typography fontSize = '22px' fontWeight={700}>
Schedule Your Call Now! (There are limited spots)
                </Typography >
                <Typography fontSize = '16px'>
                On this short call well discuss the answers you have subitted on your application, chat about your situation and if youll be a good fit to work with us 
                                </Typography>
                                </Box>
                
              )}
            </button>
            </Box>
            {/* </Link> */}
          
                    </Box>
                    </Box>
          </form>

          {isSubmitSuccessful && isSuccess && (
            <div className="mt-3 text-sm text-center text-green-500" style = {{marginBottom: '50px'}}>
              {`${message}You will be redirected shortly` || "Success. Message sent successfully"}
            </div>
          )}
          {isSubmitSuccessful && !isSuccess && (
            <div className="mt-3 text-sm text-center text-red-500">
              {message || "Something went wrong. Please try later."}
            </div>
          )}
        </Box>
      </Paper>
    </Box>

   
    </Box>
  );
}
