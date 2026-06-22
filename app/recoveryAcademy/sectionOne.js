"use client"
import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import one from "/public/images/problems/nerve.jpg"
import two from "/public/images/problems/nerves.jpeg"
import three from "/public/images/problems/excercise.jpg"
import onee from "/public/images/problems/one.png"
import twoo from "/public/images/problems/two.png"
import threee from "/public/images/problems/three.png"
import greenBack from "/public/images/problems/green.png"
import programpic from "/public/images/problems/program.jpg"

import Link from "next/link";

function SectionOne() {
    return (
        <Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block',backgroundImage: `url(${greenBack.src})` } }}>
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '50px'}}>
            {/* <Typography align = 'center' fontSize='50px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                 The Brand New
               </Typography> */}
               <Typography align = 'center' fontSize='50px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
                 TwoPaths Recovery Academy !
               </Typography>
               {/* <Typography align = 'center' fontSize='26px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
               Designed for people who have already taken part in the TwoPaths Recovery Program.
               </Typography> */}
               
               </Box>
               <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '125px', marginTop: '50px', marginBottom: '10px'}}>
                What you get...
               </Typography>
               <Box sx = {{display: 'flex', justifyContent: 'center'}}>
               <Paper elevation={10} sx={{height: '250px', flexDirection: 'rows',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '80vw', margin: '10px', borderRadius: '10px', display: 'flex' }}>
                        <Box sx={{overflow: 'hidden', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px' }}>
                        <Image src={programpic.src} height={250} width={600} alt='image'  />
                        </Box>
                       <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                       <Typography fontSize='30px' fontWeight={700} color='white' sx={{paddingLeft: '30px', paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                       The CORE tried and tested Two Paths Recovery Program
                        </Typography>
                        <Typography color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        8 Phases of a comprehensive transformational system based on the principles of Functional medicine with easy to follow video modules
                        </Typography>
                        </Box>
                    </Paper>
                    </Box>
                    <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '125px', marginTop: '50px'}}>
                In addition you receive...
               </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '30px', paddingBottom: '50px' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={one.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Nervous system reset 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Sets of exercises and best practices to help you recalibrate
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', marginRight: '50px', marginLeft: '50px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={two.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Energy system module
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Bringing together sets of exercises  from a collection of ancient practices that will move you out of states of fear and panic
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Physical assessment module 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        We help address physical issues that are contributing to your symptoms
                                                </Typography>
                                                </Box>
                    </Paper>
                </Box>
                <Typography align = 'center' fontSize='40px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                TwoPaths Key Features
               </Typography>
                <Box sx={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={onee.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Live Coaching with Jay
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '25px', paddingRight: '25px'}}>
                        One consultancy call with Jay a month, providing accountability and support during your continued transformation
                                                </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={twoo.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Monthly tips support from our two paths coaches.
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={threee.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Access
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Access to the two paths program, support and updates
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none',backgroundImage: `url(${greenBack.src})`} }}>
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '50px'}}>
            <Typography align = 'center' fontSize='50px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
                 TwoPaths Recovery Academy !
               </Typography>
               {/* <Typography align = 'center' fontSize='26px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
               Designed for people who have already taken part in the TwoPaths Recovery Program.
               </Typography> */}
               </Box>
               <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '20px', marginTop: '50px', marginBottom: '10px'}}>
                What you get...
               </Typography>
               <Box sx = {{display: 'flex', justifyContent: 'center'}}>
               <Paper elevation={10} sx={{ flexDirection: 'rows',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '95vw', margin: '10px', borderRadius: '10px', display: 'flex' }}>
                        <Box sx={{overflow: 'hidden', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px' }}>
                        <Image src={programpic.src} height={400} width={1000} alt='image'  />
                        </Box>
                       <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                       <Typography fontSize='30px' fontWeight={700} color='white' sx={{paddingLeft: '30px', paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                       The CORE tried and tested Two Paths Recovery Program
                        </Typography>
                        <Typography color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        8 Phases of a comprehensive transformational system based on the principles of Functional medicine with easy to follow video modules
                        </Typography>
                        </Box>
                    </Paper>
                    </Box>
                    <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '20px', marginTop: '50px'}}>
                In addition you receive...
               </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '30px', paddingBottom: '50px' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={one.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Nervous system reset 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Sets of exercises and best practices to help you recalibrate
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', marginRight: '10px', marginLeft: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={two.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Energy system module
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Bringing together sets of exercises from a collection of ancient practices that will move you out of states of fear and panic
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={300} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Physical assessment module 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        We help address physical issues that are contributing to your symptoms
                                                </Typography>
                                                </Box>
                    </Paper>
                </Box>
                <Typography align = 'center' fontSize='40px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
                TwoPaths Key Features
               </Typography>
                <Box sx={{ height: '150vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '450px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px', marginTop: '-200px' }}>
                        <Image src={onee.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Live Coaching with Jay
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        One consultancy  call with Jay a month, providing accountability and support during your continued transformation
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '450px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={twoo.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Monthly tips support from our two paths coaches.
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '450px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={threee.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Access
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Access to the two paths program, support and updates
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none',backgroundImage: `url(${greenBack.src})` } }}>
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '50px'}}>
            <Typography align = 'center' fontSize='40px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
                 TwoPaths Recovery Academy !
               </Typography>
               {/* <Typography align = 'center' fontSize='24px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '0px' }}>
               Designed for people who have already taken part in the TwoPaths Recovery Program.
               </Typography> */}
               </Box>
               <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '20px', marginTop: '50px', marginBottom: '10px'}}>
                What you get...
               </Typography>
               <Box sx = {{display: 'flex', justifyContent: 'center'}}>
               <Paper elevation={10} sx={{flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '90vw', margin: '10px', borderRadius: '10px', display: 'flex' }}>
                        <Box sx={{overflow: 'hidden', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
                        <Image src={programpic.src} height={250} width={600} alt='image'  />
                        </Box>
                       <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                       <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{padding: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                       The CORE tried and tested Two Paths Recovery Program
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingBottom: '20px'}}>
                        8 Phases of a comprehensive transformational system based on the principles of Functional medicine with easy to follow video modules
                        </Typography>
                        </Box>
                    </Paper>
                    </Box>
                    <Typography color = 'white' fontSize={30} fontWeight={500} sx= {{marginLeft: '20px', marginTop: '50px'}}>
                In addition you receive...
               </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '30px', paddingBottom: '50px', flexDirection: 'column' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '90vw', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={one.src} height={200} width={400} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Nervous system reset 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Sets of exercises and best practices to help you recalibrate
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '90vw', marginRight: '50px', marginLeft: '50px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',  marginTop: '30px', marginBottom: '30px' }}>
                        <Image src={two.src} height={200} width={400} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Energy system module
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        Bringing together sets of exercises from a collection of ancient practices that will move you out of states of fear and panic
                        </Typography>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '90vw', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={400} alt='image' style={{ borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
                        <Box sx= {{padding: '20px'}}>
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px' }}>
                        Physical assessment module 
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '18px' sx = {{}}>
                        We help address physical issues that are contributing to your symptoms
                                                </Typography>
                                                </Box>
                    </Paper>
                </Box>
                <Typography align = 'center' fontSize='40px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingBottom: '30px' }}>
                 TwoPaths Key Features
               </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '200px' }}>
                <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px', marginTop: '-100px' }}>
                        <Image src={onee.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Live Coaching with Jay
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        One consultancy  call with Jay a month , providing accountability and support during your continued transformation
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={twoo.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Monthly tips support from our two paths coaches.
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '50px' }}>
                        <Image src={threee.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography align = 'center' fontSize='28px' fontWeight={700} color='white' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginBottom: '10px', marginTop: '10px' }}>
                            Monthly Access
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Access to the two paths program, support and updates
                        </Typography>
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}

export default SectionOne;
