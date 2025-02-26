"use client"
import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import one from "/public/images/problems/one.png"
import two from "/public/images/problems/two.png"
import three from "/public/images/problems/three.png"

import Link from "next/link";

function SectionNine() {
    return (
        <Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
                <Box sx={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '400px', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={one.src} height={200} width={300} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '400px', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={two.src} height={200} width={300} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            6 months full support
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '400px', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src={three.src} height={200} width={300} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Lifetime Access
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
                <Box sx={{ height: '150vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '600px', height: '400px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '170px', marginTop: '200px' }}>
                        <Image src={one.src} height={300} width={450} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '600px', height: '400px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '170px' }}>
                        <Image src={two.src} height={300} width={450} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            6 months full support
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '600px', height: '400px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' , marginBottom: '170px'}}>
                        <Image src={three.src} height={300} width={450} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Lifetime Access
                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
                <Box sx={{ height: '200vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '200px' }}>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '85vw', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={one.src} height={150} width={250} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Live Coaching
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '85vw', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={two.src}  height={150} width={250} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography align = 'center' fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            6 months full support
                        </Typography>
                    </Paper>
                    <Paper elevation={5} sx={{ flexDirection: 'column', background: "#e6ffe6", width: '85vw', height: '300px', margin: '10px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '150px' }}>
                        <Image src={three.src}  height={150} width={250} alt='image' style={{ marginTop: '-250px' }} />
                        <Typography fontSize='30px' fontWeight={900} color='white' sx={{ background: 'linear-gradient(-45deg, green, #083239)', WebkitBackgroundClip: 'text', WebkitTextStroke: '8px transparent', padding: '10px' }}>
                            Lifetime Access
                        </Typography>
                    </Paper>
                </Box>

            </Box>
        </Box>
    );
}

export default SectionNine;
