"use client"
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import React from "react";
import background1 from '/public/images/recovery.jpg'
import Image from "next/image";
import { Opacity } from "@mui/icons-material";
import Link from "next/link";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

function SectionThree() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
    <Box
      sx={{
        // height: "180vh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        marginTop:'50px'
    //     backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${background1.src})`,
    //     backgroundRepeat: "no-repeat",
    // backgroundSize: "cover",
      }}
    >
      <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)">
        TwoPaths Recovery Program
      </Typography>
      {/* <Typography
        fontSize={18}
        fontWeight={400}
        color="rgb(8,51,57)"
        align="center"
        sx={{ width: "55vw" }}
      >
        Our Two Life Paths Recovery plan- the easiest, fastest and affordable
        way to end chronic disease symptoms and get your health and life back on
        track.{" "}
      </Typography> */}
      <Link href = '/recoveryPrograme'>
      <Button
        variant="outlined"
        sx={{
          borderRadius: "50px",
          color: "white",
          textTransform: "none",
          fontWeight: "300",
          fontSize: "15px",
          marginRight: "50px",
          backgroundColor: "green",
          paddingLeft: "20px",
          paddingRight: "20px",
          height: "40px",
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
        Learn More About the Recovery Program
      </Button>
      </Link>
      <Paper
        sx={{
          // height: "110vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "100px",
          // marginBottom: '100px'
        }}
      >
        <Grid2
          container
          spacing={2}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            
          }}
        >
          <Grid2
            size={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              JustifyContent: "flex-start",
              alignItems: "flex-start",
              paddingLeft: '100px',
              marginTop: '-100px'
            }}
          >
             <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: -100 },
                  }}
                >
            <Typography fontSize={40} fontWeight={400} color="rgb(8,51,57)">
              How it
            </Typography>
            <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)" sx = {{marginTop: '-15px', marginBottom: '10px'}}>
              Works?
            </Typography>
            <Typography
              fontSize={18}
              fontWeight={400}
              color="rgb(8,51,57)"
              align="left"
            >
              We provide an integrative clinical experience online. We diagnose,
              treat, and support you remotely. Operating online allows us to
              have more points of contact and continuous follow-up, whilst
              giving you, the patient, an opportunity for 24-7 support – no
              matter what the question is. Our mission is to bring vitality back
              to your life.{" "}
            </Typography>
            </motion.div>
          </Grid2>
          <Grid2  size={8} sx= {{display:'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', paddingTop: '50px', paddingBottom: '50px'}}>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ width: "50vw", borderRadius: '30px', padding: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 01</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Assessment </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              Our patient-practitioner relationship begins with an initial appointment. We take the time to learn all about you and go beyond the symptoms to find the root cause of your chronic condition. 
                </Typography>

            </Paper>
            </motion.div>
            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.75 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ width: "50vw", borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 02</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Blueprint </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              The blueprint is your personalized treatment protocol. This is a fully tailored treatment program based on in-depth lab testing and clinical analysis. It includes dietary principles, specific supplementation protocols, and lifestyle prescriptions.                </Typography>

            </Paper>
            </motion.div>
            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 1 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ width: "50vw", borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 03</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Support </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              We pride ourselves on offering unmatched support at TwoPaths and treating every patient as an individual. We will stand by you and support you throughout your entire treatment with us - this includes unlimited email support, follow up appointments, and multiple touch points throughout the week.

             </Typography>

            </Paper>
            </motion.div>

          </Grid2>
        </Grid2>
      </Paper>
    </Box>
    </Box>


    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
    <Box
      sx={{
        // height: "300vh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        marginTop: '50px'
    //     backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${background1.src})`,
    //     backgroundRepeat: "no-repeat",
    // backgroundSize: "cover",
      }}
    >
      <Typography align = 'center' fontSize={40} fontWeight={700} color="rgb(8,51,57)">
        TwoPaths Recovery Program
      </Typography>
      {/* <Typography
        fontSize={18}
        fontWeight={400}
        color="rgb(8,51,57)"
        align="center"
        sx={{ width: "55vw" }}
      >
        Our Two Life Paths Recovery plan- the easiest, fastest and affordable
        way to end chronic disease symptoms and get your health and life back on
        track.{" "}
      </Typography> */}
      <Link href = '/recoveryPrograme'>
      <Button
        variant="outlined"
        sx={{
          borderRadius: "50px",
          color: "white",
          textTransform: "none",
          fontWeight: "300",
          fontSize: "15px",
          // marginRight: "50px",
          backgroundColor: "green",
          paddingLeft: "20px",
          paddingRight: "20px",
          height: "40px",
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
        Learn More About the Recovery Program
      </Button>
      </Link>
      <Paper
        sx={{
          // height: "240vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "50px",
          paddingBottom: '30px'
        }}
      >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              JustifyContent: "center",
              alignItems: "center",
              padding: '30px',
              // marginTop: '-100px'
            }}
          >
            <Typography fontSize={30} fontWeight={400} color="rgb(8,51,57)">
              How it
            </Typography>
            <Typography fontSize={40} fontWeight={700} color="rgb(8,51,57)" sx = {{marginTop: '-15px', marginBottom: '10px'}}>
              Works?
            </Typography>
            <Typography
              fontSize={18}
              fontWeight={400}
              color="rgb(8,51,57)"
              align="center"
            >
              We provide an integrative clinical experience online. We diagnose,
              treat, and support you remotely. Operating online allows us to
              have more points of contact and continuous follow-up, whilst
              giving you, the patient, an opportunity for 24-7 support – no
              matter what the question is. Our mission is to bring vitality back
              to your life.{" "}
            </Typography>
          </Box>
          <Box sx= {{display:'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
                  
            <Paper elevation= {5} sx={{ width: "90vw", borderRadius: '30px', padding: '30px', marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 01</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Assessment </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              Our patient-practitioner relationship begins with an initial appointment. We take the time to learn all about you and go beyond the symptoms to find the root cause of your chronic condition. 
                </Typography>
               
            </Paper>
            </motion.div>
            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.75 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ width: "90vw", borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 02</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Blueprint </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              The blueprint is your personalized treatment protocol. This is a fully tailored treatment program based on in-depth lab testing and clinical analysis. It includes dietary principles, specific supplementation protocols, and lifestyle prescriptions.                </Typography>

            </Paper>
            </motion.div>
            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 1 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ width: "90vw", borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 03</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Support </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              We pride ourselves on offering unmatched support at TwoPaths and treating every patient as an individual. We will stand by you and support you throughout your entire treatment with us - this includes unlimited email support, follow up appointments, and multiple touch points throughout the week.

             </Typography>

            </Paper>
            </motion.div>
          </Box>
      </Paper>
    </Box>
    </Box>


    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <Box
      sx={{
        // height: "180vh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        marginTop: '100px'
    //     backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${background1.src})`,
    //     backgroundRepeat: "no-repeat",
    // backgroundSize: "cover",
      }}
    >
      <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)">
        TwoPaths Recovery Program
      </Typography>
      {/* <Typography
        fontSize={18}
        fontWeight={400}
        color="rgb(8,51,57)"
        align="center"
        sx={{ width: "55vw" }}
      >
        Our Two Life Paths Recovery plan- the easiest, fastest and affordable
        way to end chronic disease symptoms and get your health and life back on
        track.{" "}
      </Typography> */}
      <Link href = '/recoveryPrograme'>
      <Button
        variant="outlined"
        sx={{
          borderRadius: "50px",
          color: "white",
          textTransform: "none",
          fontWeight: "300",
          fontSize: "15px",
          marginRight: "50px",
          backgroundColor: "green",
          paddingLeft: "20px",
          paddingRight: "20px",
          height: "40px",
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
        Learn More About the Recovery Program
      </Button>
      </Link>
      <Paper
        sx={{
          // height: "110vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "50px",
        }}
      >
        <Grid2
          container
          spacing={2}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: '30px'
            // height: "95vh",
          }}
        >
          <Grid2
            size={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              JustifyContent: "flex-start",
              alignItems: "flex-start",
              // paddingLeft: '100px',
              // marginTop: '-100px'
            }}
          >
            <Typography fontSize={40} fontWeight={400} color="rgb(8,51,57)">
              How it
            </Typography>
            <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)" sx = {{marginTop: '-15px', marginBottom: '10px'}}>
              Works?
            </Typography>
            <Typography
              fontSize={18}
              fontWeight={400}
              color="rgb(8,51,57)"
              align="left"
            >
              We provide an integrative clinical experience online. We diagnose,
              treat, and support you remotely. Operating online allows us to
              have more points of contact and continuous follow-up, whilst
              giving you, the patient, an opportunity for 24-7 support – no
              matter what the question is. Our mission is to bring vitality back
              to your life.{" "}
            </Typography>
          </Grid2>
          <Grid2  size={8} sx= {{display:'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{ borderRadius: '30px', padding: '30px', marginTop: '0px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 01</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Assessment </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              Our patient-practitioner relationship begins with an initial appointment. We take the time to learn all about you and go beyond the symptoms to find the root cause of your chronic condition. 
                </Typography>

            </Paper>
            </motion.div>

            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.75 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{  borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 02</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Blueprint </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              The blueprint is your personalized treatment protocol. This is a fully tailored treatment program based on in-depth lab testing and clinical analysis. It includes dietary principles, specific supplementation protocols, and lifestyle prescriptions.                </Typography>

            </Paper>
            </motion.div>

            <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 1 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
            <Paper elevation= {5} sx={{  borderRadius: '30px', padding: '30px',marginTop: '30px' }}>
              <Typography fontSize ={18} fontWeight= {100} sx = {{color: 'green'}}>Step 03</Typography>
              <Typography fontSize ={22} fontWeight= {700} sx = {{color: 'rgb(8,51,57)'}}>Support </Typography>
              <Typography fontSize ={18} fontWeight= {400} sx = {{color: 'rgb(87, 87, 87)', marginTop: '10px'}}>
              We pride ourselves on offering unmatched support at TwoPaths and treating every patient as an individual. We will stand by you and support you throughout your entire treatment with us - this includes unlimited email support, follow up appointments, and multiple touch points throughout the week.

             </Typography>

            </Paper>
            </motion.div>
          </Grid2>
        </Grid2>
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}

export default SectionThree;
