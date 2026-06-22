"use client"
import { Box, Button, Divider, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import one from "/public/images/problems/one.png"
import two from "/public/images/problems/two.png"
import three from "/public/images/problems/three.png"
import greenBack from "/public/images/problems/green.png"
import Link from "next/link";
import RadioButtonCheckedRoundedIcon from '@mui/icons-material/RadioButtonCheckedRounded';

function SectionNine() {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px' } }}>
                <Typography align='center' fontSize='50px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', padding: '50px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            How long is the program?
                        </Typography>
                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    The program is six months long incorporating five phases of a transformational program
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules

                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>


                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Why does it exist?
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We understood that brain retraining /nervous system work  was a small part of the solution &apos;you can&apos;t brain retrain heavy metals out of the brain&apos; !
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We wanted to give people a solid foundation for health and not just temporary bandaids.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    This is the ULTIMATE reset for BODY and MIND

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', marginBottom: '100px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Using Our System, You will:
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the fundamental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>

            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px', marginTop: '50px' } }}>
            <Typography align='center' fontSize='50px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', padding: '50px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            How long is the program?
                        </Typography>
                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    The program is six months long incorporating five phases of a transformational program
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules

                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', margin: '30px' }}>


                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Why does it exist?
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We understood that brain retraining /nervous system work  was a small part of the solution &apos;you can&apos;t brain retrain heavy metals out of the brain&apos; !
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We wanted to give people a solid foundation for health and not just temporary bandaids.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    This is the ULTIMATE reset for BODY and MIND

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ width: '80vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '30px', borderRadius: '10px', display: 'flex', marginBottom: '100px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
                            Using Our System, You will:
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the fundamental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none', backgroundImage: `url(${greenBack.src})`, width: '95vw', borderRadius: '30px', marginTop: '50px' } }}>

            <Typography align='center' fontSize='40px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '50px' }}>
                    More About The Recovery Program
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', padding: '10px', justifyContent: 'center', alignItems: 'center' }}>

                    <Paper elevation={10} sx={{ width: '90vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '10px', borderRadius: '10px', display: 'flex', margin: '30px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginTop: '20px' }}>
                            How long is the program?
                        </Typography>
                        <Box sx= {{marginBottom: '20px'}}>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    The program is six months long incorporating five phases of a transformational program
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    In addition, there are regular individual check-in calls with the teamwhere we help you stay on track and give you specific advice for your specific situation.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    You&apos;ll have access to , check-in calls, direct messaging , core program and bonus modules

                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                    <Paper elevation={10} sx={{ width: '90vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '10px', borderRadius: '10px', display: 'flex', margin: '30px' }}>


                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginTop: '20px' }}>
                            Why does it exist?
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    We created this Recovery Program because there simply wasn&apos;t a solution out there focused  on aspects of FUNCTIONAL MEDICINE  and NERVOUS SYSTEM WORK
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We understood that brain retraining /nervous system work  was a small part of the solution &apos;you can&apos;t brain retrain heavy metals out of the brain&apos; !
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    We wanted to give people a solid foundation for health and not just temporary bandaids.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    This is the ULTIMATE reset for BODY and MIND

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={10} sx={{ width: '90vw', flexDirection: 'column', background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)', padding: '10px', borderRadius: '10px', display: 'flex', marginBottom: '100px' }}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='white' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginTop: '20px' }}>
                            Using Our System, You will:
                        </Typography>

                        <Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>
                                    Understand exactly what caused you to be where you are today so you can avoid this situation again in the future.
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Discover a step-by-step recovery process designed to help you confidently improve month over month, regardless of where you&apos;re at today. We want to help you work towards this goal if you&apos;re not there already.
                                </Typography>

                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to shift your body towards parasympathetic mode - the ultimate healing state of the body.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the tools required to manage overwhelming symptoms such as the brain retraining , a simple brain retraining technique to combat anxiety and negative thoughts (an exercise that take split seconds) and easy-to-do daily activities for your specific situation.

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn the fundamental concepts and tools of Functional Medicine , to help clean the &apos;dirty fishtank&apos;

                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center' }}>
                                <RadioButtonCheckedRoundedIcon style={{
                                    color: "green",
                                    fontSize: "30",
                                    marginRight: "10px",
                                }} />
                                <Typography align='left' color='white' fontSize={20}>

                                    Learn how to manage the emotional rollercoaster that comes with this illness following a proven recovery path that has been the foundation for many people&apos;s recoveries from all around the world.

                                </Typography>
                            </Box>
                        </Box>

                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}

export default SectionNine;
