"use client"
import { Box, Button, Paper, Typography } from '@mui/material';
import React, { useState, useRef, useEffect } from "react";
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";

type Props = {};

const requiredSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
});


function SectionOne({ }: Props) {
  const [status, setStatus] = useState<number | null>(null);
  const [message, setMessage] = useState<string>("");
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [run, setRun] = useState<boolean>(false);
  const [totalCounts, setTotalCounts] = useState<number>(400);
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const { innerWidth: width, innerHeight: height } = window;
    setDimensions({
      width,
      height,
    });
  }, []);


  return (
    <Box>
      <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'block', xl: 'block' } }}>

        <Paper sx={{ background: "#e6ffe6", padding: '50px', marginLeft: '100px', marginRight: '100px', marginTop: '100px', marginBottom: '50px', borderRadius: '30px' }}>
          <Typography fontSize="30px" fontWeight="400" color="rgb(8,51,57)">
            Let me send you today
          </Typography>
          <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx={{ marginBottom: '30px' }}>
            Your FREE Guide on ‘How to ground your energy and strengthen your immune system’
          </Typography>
          <div className="flex flex-col space-y-8 md:w-[500px]">
            <Formik
              initialValues={{
                email: "",
              }}
              validationSchema={requiredSchema}
              onSubmit={async (values, { resetForm }) => {
                setButtonDisabled(true);
                try {
                  // Send data to your Next.js API route
                  const response = await fetch('/api/brevo', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(values),
                  });

                  if (response.ok) {
                    alert('Contact created successfully!');
                    // Optionally reset the form
                  } else {
                    alert('Error creating contact.');
                  }
                } catch (error) {
                  console.error('Submission error:', error);
                  alert('An error occurred during submission.');
                } finally {
                  setSubmitting(false);
                }
                try {
                  const response = await fetch("/api/subscribe", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      email: values?.email,
                    }),
                  });
                  const datas = await response.json();
                  if (datas.status >= 400) {
                    setStatus(datas.status);
                    setMessage("Email already exists");
                    setTimeout(() => {
                      setMessage("");
                      setButtonDisabled(false);
                    }, 2000);
                    return;
                  }

                  setStatus(201);
                  setMessage("Thank you for subscribing my newsletter 👻.");
                  setRun(true);
                  setTimeout(() => {
                    setTotalCounts(0);
                    setMessage("");
                    resetForm();
                    setButtonDisabled(false);
                  }, 4000);
                  setTotalCounts(400);
                } catch (error) {
                  setStatus(500);
                  setMessage("Email already exists.");
                  setTimeout(() => {
                    setMessage("");
                    setButtonDisabled(false);
                  }, 2000);
                }
              }}
            >
              <Form className="w-full">
                <div className="w-full bg-transparent border flex-1 border-black rounded-full flex gap-2 px-3">
                  <Field type="email" name="email" className="w-full grow rounded-md bg-transparent px-5 py-3 outline-none" placeholder="Enter your email" autoComplete="off" />
                  <button className="rounded-full bg-black  my-2 px-4 py-2 font-bold text-gray-100 transition-all hover:scale-105 hover:bg-gray-900 disabled:opacity-80" type="submit" disabled={buttonDisabled}>
                    {submitting ? "Submitting" : "Subscribe"}
                  </button>
                </div>
                {message && <p className={`${status !== 201 ? "text-red-500" : "text-green-500"} pt-4 font-black`}>{message}</p>}
              </Form>
            </Formik>
          </div>
        </Paper>
      </Box>

      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

        <Paper sx={{ background: "#e6ffe6", padding: '20px', marginLeft: '10px', marginRight: '10px', marginTop: '30px', marginBottom: '50px', borderRadius: '30px' }}>
          <Typography fontSize="20px" fontWeight="400" color="rgb(8,51,57)">
            Let me send you today
          </Typography>
          <Typography fontSize="30px" fontWeight="700" color="rgb(8,51,57)" sx={{ marginBottom: '30px', lineHeight: '40px' }}>
            Your FREE Guide on ‘How to ground your energy and strengthen your immune system’
          </Typography>
          <div className="flex flex-col space-y-8 md:w-[500px]">
            <Formik
              initialValues={{
                email: "",
              }}
              validationSchema={requiredSchema}
              onSubmit={async (values, { resetForm }) => {
                setButtonDisabled(true);
                try {
                  // Send data to your Next.js API route
                  const response = await fetch('/api/brevo', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(values),
                  });

                  if (response.ok) {
                    alert('Contact created successfully!');
                    // Optionally reset the form
                  } else {
                    alert('Error creating contact.');
                  }
                } catch (error) {
                  console.error('Submission error:', error);
                  alert('An error occurred during submission.');
                } finally {
                  setSubmitting(false);
                }
                try {
                  const response = await fetch("/api/subscribe", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      email: values?.email,
                    }),
                  });
                  const datas = await response.json();
                  if (datas.status >= 400) {
                    setStatus(datas.status);
                    setMessage("Error joining the newsletter. You can directly contact me at github@ebraj.");
                    setTimeout(() => {
                      setMessage("");
                      setButtonDisabled(false);
                    }, 2000);
                    return;
                  }

                  setStatus(201);
                  setMessage("Thank you for subscribing my newsletter 👻.");
                  setRun(true);
                  setTimeout(() => {
                    setTotalCounts(0);
                    setMessage("");
                    resetForm();
                    setButtonDisabled(false);
                  }, 4000);
                  setTotalCounts(400);
                } catch (error) {
                  setStatus(500);
                  setMessage("Error joining the newsletter. You can directly contact me at github@ebraj.");
                  setTimeout(() => {
                    setMessage("");
                    setButtonDisabled(false);
                  }, 2000);
                }
              }}
            >
              <Form className="w-full">
                <div className="w-full bg-transparent border flex-1 border-black rounded-full flex gap-2 px-3">
                  <Field type="email" name="email" className="w-full grow rounded-md bg-transparent px-5 py-3 outline-none" placeholder="Enter your email" autoComplete="off" />
                  <button className="rounded-full bg-black  my-2 px-4 py-2 font-bold text-gray-100 transition-all hover:scale-105 hover:bg-gray-900 disabled:opacity-80" type="submit" disabled={buttonDisabled}>
                    {submitting ? "Submitting" : "Subscribe"}
                  </button>
                </div>
                {message && <p className={`${status !== 201 ? "text-red-500" : "text-green-500"} pt-4 font-black`}>{message}</p>}
              </Form>
            </Formik>
          </div>
        </Paper>
      </Box>
    </Box>

  );
}


export default SectionOne
