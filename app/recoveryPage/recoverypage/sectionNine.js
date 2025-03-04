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
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px' } }}>
                <Typography align='center' fontSize='50px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', padding: '50px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{ width: '60vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            How long is the program?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20}>
                        <br></br>
                            The program is 6 months long incorperating 5 phases of a transformational program
                            <br></br>
                            <br></br>
                            In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                            <br></br>
                            <br></br>
                            You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules

                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Why does it exist?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20}>
                        <br></br>
                            We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                            <br></br>
                            <br></br>
                            We understood that brainretraining /nervous system work  was a small part of the solution &apos;you cant brainretrain heavy metals out of the brain&apos; !
                            <br></br>
                            <br></br>
                            We wanted to give people a solid foundation for health and not just temporary bandaids.
                            <br></br>
                            <br></br>
                            This is the ULTIMATE reset for BODY and MIND


                        </Typography>
                    </Paper>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', width: '87vw', marginBottom: '100px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Using Our System, You will:
                        </Typography>
                        <Typography align='left' color='white' fontSize={20}>
                        <br></br>
                            1. Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                            <br></br>
                            <br></br>
                            2. Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                            <br></br>
                            <br></br>
                            3. Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.
                            <br></br>
                            <br></br>
                            4. Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.
                            <br></br>
                            <br></br>
                            5. Learn the fundemental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;
                            <br></br>
                            <br></br>
                            6. Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.


                        </Typography>
                    </Paper>
                </Box>

            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px', marginTop: '50px' } }}>
                <Typography align='center' fontSize='40px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', padding: '50px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{  flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            How long is the program?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20}>
                        <br></br>
                            The program is 6 months long incorperating 5 phases of a transformational program
                            <br></br>
                            <br></br>
                            In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                            <br></br>
                            <br></br>
                            You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules

                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Why does it exist?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20}>
                        <br></br>
                            We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                            <br></br>
                            <br></br>
                            We understood that brainretraining /nervous system work  was a small part of the solution.. &apos;you cant brainretrain heavy metals out of the brain&apos; !
                            <br></br>
                            <br></br>
                            We wanted to give people a solid foundation for health and not just temporary bandaids.
                            <br></br>
                            <br></br>
                            This is the ULTIMATE reset for BODY and MIND


                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex',  margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Using Our System, You will:
                        </Typography>
                        <Typography align='left' color='white' fontSize={20}>
                        <br></br>
                            1. Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                            <br></br>
                            <br></br>
                            2. Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                            <br></br>
                            <br></br>
                            3. Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.
                            <br></br>
                            <br></br>
                            4. Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.
                            <br></br>
                            <br></br>
                            5. Learn the fundemental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;
                            <br></br>
                            <br></br>
                            6. Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.


                        </Typography>
                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px', marginTop: '50px' } }}>

                <Typography align='center' fontSize='40px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', padding: '20px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '20px', borderRadius: '10px', display: 'flex', margin: '0px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            How long is the program?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20} sx = {{}}>
                        <br></br>
                            The program is 6 months long incorperating 5 phases of a transformational program
                            <br></br>
                            <br></br>
                            In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                            <br></br>
                            <br></br>
                            You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules
                            <br></br>
                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '20px', borderRadius: '10px', display: 'flex', marginTop: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Why does it exist?
                        </Typography>
                        <Typography align='justify' color='white' fontSize={20}>
                        <br></br>
                            We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                            <br></br>
                            <br></br>
                            We understood that brain retraining /nervous system work  was a small part of the solution.. &apos;you cant brainretrain heavy metals out of the brain&apos; !
                            <br></br>
                            <br></br>
                            We wanted to give people a solid foundation for health and not just temporary bandaids.
                            <br></br>
                            <br></br>
                            This is the ULTIMATE reset for BODY and MIND


                        </Typography>
                    </Paper>
                    <Paper elevation={10} sx={{ flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px',marginTop: '30px', marginBottom: '100px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Using Our System, You will:
                        </Typography>
                        <Typography align = 'justify' color='white' fontSize={20}>
                        <br></br>
                            1. Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                            <br></br>
                            <br></br>
                            2. Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                            <br></br>
                            <br></br>
                            3. Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.
                            <br></br>
                            <br></br>
                            4. Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.
                            <br></br>
                            <br></br>
                            5. Learn the fundemental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;
                            <br></br>
                            <br></br>
                            6. Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.



                        </Typography>
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}

export default SectionNine;
