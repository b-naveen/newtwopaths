"use client"
import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import person from "/public/images/sanjay5.png";
import brain from "/public/images/problems/brain.jpg"
import fatiuge from "/public/images/problems/fatiuge.jpg"
import dis from "/public/images/problems/dis.jpeg"
import anxitey from "/public/images/problems/anxitey.jpeg"
import sleep from "/public/images/problems/sleep.jpg"
import visual from "/public/images/problems/visual.jpg"
import tinnitus from "/public/images/problems/tinnitus.jpg"
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";
import Link from "next/link";

function SectionEight() {
    return (
        <Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
            <Typography align = 'center' fontSize = '30px' fontWeight= '800' sx = {{width: '80vw', marginBottom: '30px'}}>
                Have you experienced any of these symptoms that remain unexplained or unresolved by medical professionals?
            </Typography>
            {/* <Image src = {brain.src} width = {80} height = {80}/> */}
           <Box sx = {{display: 'flex'}}>
            <Box sx={{
                backgroundImage: `url(${brain.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Brain Fog
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${fatiuge.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Disaccociation
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${dis.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Anxitey and Depression
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${anxitey.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Issues
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Box sx = {{display: 'flex'}}>
             <Box sx={{
                backgroundImage: `url(${sleep.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Disorders
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${visual.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(3px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Visual Snow
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${tinnitus.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '320px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Tinnitus
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Typography align = 'center' fontSize = '24px' fontWeight= '500' sx = {{width: '80vw', marginTop: '30px', marginBottom: '30px'}}>
            If you responded with a yes to any of these questions, then We can help !
            </Typography>
            <Paper sx= {{width: '100vw', padding: '30px', backgroundColor:"#e6ffe6", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                <Typography align = 'center' fontSize = '50px' fontWeight={900} sx = {{width: '80vw'}} >
                Has every doctor dismissed your symptoms as all in your head?
                </Typography>
                <Typography align = 'center' fontSize = '50px' fontWeight={900} sx = {{color: 'green'}}>
                You are not alone.
                </Typography>
                <Typography align = 'center' fontSize = '24px' fontWeight={600} sx = {{width: '80vw'}}>
                Most of our clients have been there too. At my clinic, we listen, uncover the root cause, and address real suffering, instead of just giving you band-aid solutions.
                </Typography>
                <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                marginRight: "50px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "130px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Paper>
        </Box>
        </Box>


        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
            <Typography align = 'center' fontSize = '24px' fontWeight= '800' sx = {{lineHeight: '30px',width: '95vw', marginBottom: '30px'}}>
                Have you experienced any of these symptoms that remain unexplained or unresolved by medical professionals?
            </Typography>
            {/* <Image src = {brain.src} width = {80} height = {80}/> */}
           <Box sx = {{display: 'flex', flexDirection: 'column'}}>
            
            <Box sx={{
                backgroundImage: `url(${fatiuge.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Disaccociation
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${dis.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Anxitey and Depression
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${brain.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px',width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Brain Fog
                    </Typography>
                </Box>
            </Box>
             <Box sx={{
                backgroundImage: `url(${anxitey.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography  align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Issues
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Box sx = {{display: 'flex', flexDirection: 'column'}}>
             <Box sx={{
                backgroundImage: `url(${sleep.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Disorders
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${visual.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(3px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography  align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Visual Snow
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${tinnitus.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "150px",
                width: '100vw',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '150px', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography  align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Tinnitus
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Typography align = 'center' fontSize = '22px' fontWeight= '500' sx = {{width: '95vw', marginTop: '30px', marginBottom: '30px'}}>
            If you responded with a yes to any of these questions, then We can help !
            </Typography>
            <Paper sx= {{width: '100vw', padding: '30px', backgroundColor:"#e6ffe6", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                <Typography align = 'center' fontSize = '35px' fontWeight={900} sx = {{width: '95vw', lineHeight: '40px', marginBottom: '20px'}} >
                Has every doctor dismissed your symptoms as all in your head?
                </Typography>
                <Typography align = 'center' fontSize = '50px' fontWeight={900} sx = {{color: 'green', lineHeight: '50px', marginBottom: '20px'}}>
                You are not alone.
                </Typography>
                <Typography align = 'center' fontSize = '22px' fontWeight={600} sx = {{width: '95vw'}}>
                Most of our clients have been there too. At my clinic, we listen, uncover the root cause, and address real suffering, instead of just giving you band-aid solutions.
                </Typography>
                <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "180px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Paper>
        </Box>
        </Box>


        <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
            <Typography align = 'center' fontSize = '30px' fontWeight= '800' sx = {{width: '80vw', marginBottom: '30px'}}>
                Have you experienced any of these symptoms that remain unexplained or unresolved by medical professionals?
            </Typography>
            {/* <Image src = {brain.src} width = {80} height = {80}/> */}
           <Box sx = {{display: 'flex'}}>
           
            <Box sx={{
                backgroundImage: `url(${fatiuge.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Disaccociation
                    </Typography>
                </Box>
            </Box> <Box sx={{
                backgroundImage: `url(${dis.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Anxitey and Depression
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Box sx={{display: 'flex'}}>
             <Box sx={{
                backgroundImage: `url(${anxitey.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Issues
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${sleep.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px', width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align = 'center' fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                        Sleep Disorders
                    </Typography>
                </Box>
            </Box> 
            </Box>
            <Box sx = {{display: 'flex'}}>
             <Box sx={{
                backgroundImage: `url(${visual.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',
            }}
            >
                <Box sx={{ backdropFilter: 'blur(3px)', height: '250px', width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Visual Snow
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                backgroundImage: `url(${tinnitus.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height: "250px",
                width: '380px',

            }}
            >
                <Box sx={{ backdropFilter: 'blur(2px)', height: '250px',width: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography fontSize = '45px' fontWeight = '900' color="#e6ffe6" >
                    Tinnitus
                    </Typography>
                </Box>
            </Box>
            </Box>
            <Typography align = 'center' fontSize = '24px' fontWeight= '500' sx = {{width: '80vw', marginTop: '30px', marginBottom: '30px'}}>
            If you responded with a yes to any of these questions, then We can help !
            </Typography>
            <Paper sx= {{width: '100vw', padding: '30px', backgroundColor:"#e6ffe6", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                <Typography align = 'center' fontSize = '50px' fontWeight={900} sx = {{width: '95vw', lineHeight: '60px'}} >
                Has every doctor dismissed your symptoms as all in your head?
                </Typography>
                <Typography align = 'center' fontSize = '50px' fontWeight={900} sx = {{color: 'green'}}>
                You are not alone.
                </Typography>
                <Typography align = 'center' fontSize = '24px' fontWeight={600} sx = {{width: '95vw'}}>
                Most of our clients have been there too. At my clinic, we listen, uncover the root cause, and address real suffering, instead of just giving you band-aid solutions.
                </Typography>
                <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "130px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Paper>
        </Box>
        </Box>
        </Box>
    );
}

export default SectionEight;
