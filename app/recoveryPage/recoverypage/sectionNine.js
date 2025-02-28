"use client"
import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import one from "/public/images/problems/one.png"
import two from "/public/images/problems/two.png"
import three from "/public/images/problems/three.png"
import greenBack from "/public/images/problems/green.png"
import Link from "next/link";

function SectionNine() {
    return (
        <Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block',backgroundImage: `url(${greenBack.src})` } }}>
               <Typography align = 'center' fontSize = '40px' fontWeight='700' color = 'white' sx = {{paddingTop: '50px'}}>
                 TwoPaths has three Key Features
               </Typography>
                <Box sx={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={one.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Live coaching with jay 2x per weex for 6 weeks
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={two.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            6 Months Full Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Calls for clarity and direct messaging with our two paths coaches
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Lifetime Acceess
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Access to the two paths program, support and updates
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none',backgroundImage: `url(${greenBack.src})`, width: '100vw' } }}>
            <Typography align = 'center' fontSize = '40px' fontWeight='700' color = 'white' sx = {{paddingTop: '50px'}}>
                 TwoPaths has three Key Features
               </Typography>
                <Box sx={{ height: '150vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={one.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Live coaching with jay 2x per weex for 6 weeks
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={two.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            6 Months Full Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Calls for clarity and direct messaging with our two paths coaches
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '400px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={300} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Lifetime Acceess
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Access to the two paths program, support and updates
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none',backgroundImage: `url(${greenBack.src})` } }}>
            <Typography align = 'center' fontSize = '40px' fontWeight='700' color = 'white' sx = {{paddingTop: '50px'}}>
                 TwoPaths has three Key Features
               </Typography>
                <Box sx={{ height: '200vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '200px' }}>
                <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px', marginTop: '-100px' }}>
                        <Image src={one.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Live coaching with jay 2x per weex for 6 weeks
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={two.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            6 Months Full Support
                        </Typography>
                        <Typography align = 'center' color = 'white' fontSize = '22px' sx = {{paddingLeft: '30px', paddingRight: '30px'}}>
                        Calls for clarity and direct messaging with our two paths coaches
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column',background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', width: '320px', height: '300px', margin: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={250} alt='image' style={{ marginTop: '-150px' }} />
                        <Typography fontSize='30px' fontWeight={700} color='rgba(0,71,63,1)' sx={{ background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', padding: '10px' }}>
                            Lifetime Acceess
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

export default SectionNine;
