"use client";
import { Avatar, Box, Button, Paper, Typography } from "@mui/material";
import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import ava1 from "/public/images/ava1.png";
import ava2 from "/public/images/ava2.png";
import ava4 from "/public/images/ava4.png";

const responsive = {
  0: { items: 1 },
  568: { items: 1 },
  1024: { items: 2 },
};

const items = [
  <Paper key = "1"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",
        marginRight: '50px',
      marginLeft: "50px",
      marginBottom: "10px",
      height: "60vh",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        <Paper
          sx={{
            height: "100px",
            width: "100px",
            backgroundColor: "green",
            borderRadius: "0px 30px 0px 100px",
          }}
        >
          <Typography
            fontSize={100}
            align="center"
            sx={{ marginTop: "-10px", marginLeft: "5px", color: "white" }}
          >
            &quot;
          </Typography>
        </Paper>
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava4.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '50px'}}>
        Kevin
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Just wanted to say I am grateful I came across your channel recently. I
      recently underwent an verwhelming amount of stress that came from mild
      hearing loss to a dysregulated immune system after taking some prescribed
      medication. I suffered my first ever severe panic attack, and the stress
      of it all ultimately led to me developing migraines with aura, including
      mild VSS symptoms. I started following your protocol, and so far, I want
      to say thank you for giving me the strength and hope to take healing into
      my own hands. The pressure and stress of this all occurred within a month,
      but I have now realized I can and will be okay.
    </Typography>
  </Paper>,
  <Paper
  key = "2"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      marginLeft: "50px",
      marginRight: "50px",
      marginBottom: "10px",
      height: "60vh",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        <Paper
          sx={{
            height: "80px",
            width: "100px",
            backgroundColor: "green",
            borderRadius: "0px 30px 0px 100px",
          }}
        >
          <Typography
            fontSize={100}
            align="center"
            sx={{ marginTop: "-10px", marginLeft: "5px", color: "white" }}
          >
            &quot;
          </Typography>
        </Paper>
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava2.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '50px'}}>
      James
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Keep up the holistic advice, as I agree western medicine has denigrated
      the importance of health to some degree through its pharmaceutical
      approach. I know healing and curing myself of the migraines and VSS
      symptoms will take a while, but I am determined to be better than I am
      now. God bless you, and continue this amazing work. You are appreciated
      and admired for the help you put out for others.
    </Typography>
  </Paper>,
  <Paper
  key = "3"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      marginLeft: "50px",
      marginBottom: "10px",
      marginRight: '50px',
      height: "60vh",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        <Paper
          sx={{
            height: "80px",
            width: "100px",
            backgroundColor: "green",
            borderRadius: "0px 30px 0px 100px",
          }}
        >
          <Typography
            fontSize={100}
            align="center"
            sx={{ marginTop: "-10px", marginLeft: "5px", color: "white" }}
          >
            &quot;
          </Typography>
        </Paper>
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava1.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '50px'}}>
      Nat
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      My liver was hurting too, I&apos;ve now got that head pressure headache but it
      disappeared last week so I know it&apos;s getting better, I don&apos;t know what I
      would of done without coming across this channel, thought I was going
      insane but this all makes sense, life&apos;s a weird 1. I started following
      your protocol, and so far, I want to say thank you for giving me the
      strength and hope to take healing into my own hands. The pressure and
      stress of this all occurred within a month, but I have now realized I can
      and will be okay.
    </Typography>
  </Paper>,
];


const items2 = [
  <Paper key = "1"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",
       margin: '20px'
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava4.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      Kevin
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Just wanted to say I am grateful I came across your channel recently. I
      recently underwent an overwhelming amount of stress that came from mild
      hearing loss to a dysregulated immune system after taking some prescribed
      medication. I suffered my first ever severe panic attack, and the stress
      of it all ultimately led to me developing migraines with aura, including
      mild VSS symptoms. I started following your protocol, and so far, I want
      to say thank you for giving me the strength and hope to take healing into
      my own hands. The pressure and stress of this all occurred within a month,
      but I have now realized I can and will be okay.
    </Typography>
  </Paper>,
  <Paper
  key = "2"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      margin: '20px'


    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava2.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      James
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Keep up the holistic advice, as I agree western medicine has denigrated
      the importance of health to some degree through its pharmaceutical
      approach. I know healing and curing myself of the migraines and VSS
      symptoms will take a while, but I am determined to be better than I am
      now. God bless you, and continue this amazing work. You are appreciated
      and admired for the help you put out for others.
    </Typography>
  </Paper>,
  <Paper
  key = "3"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      margin: '20px'

    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
       
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava1.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      Nat
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      My liver was hurting too, I&apos;ve now got that head pressure headache but it
      disappeared last week so I know it&apos;s getting better, I don&apos;t know what I
      would of done without coming across this channel, thought I was going
      insane but this all makes sense, life&apos;s a weird 1. I started following
      your protocol, and so far, I want to say thank you for giving me the
      strength and hope to take healing into my own hands. The pressure and
      stress of this all occurred within a month, but I have now realized I can
      and will be okay.
    </Typography>
  </Paper>,
];

const items3 = [
  <Paper key = "1"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",
        marginRight: '50px',
      marginLeft: "50px",
      marginBottom: "10px",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava4.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      Kevin
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Just wanted to say I am grateful I came across your channel recently. I
      recently underwent an verwhelming amount of stress that came from mild
      hearing loss to a dysregulated immune system after taking some prescribed
      medication. I suffered my first ever severe panic attack, and the stress
      of it all ultimately led to me developing migraines with aura, including
      mild VSS symptoms. I started following your protocol, and so far, I want
      to say thank you for giving me the strength and hope to take healing into
      my own hands. The pressure and stress of this all occurred within a month,
      but I have now realized I can and will be okay.
    </Typography>
  </Paper>,
  <Paper
  key = "2"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      marginLeft: "50px",
      marginRight: "50px",
      marginBottom: "10px",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <Box
        sx={{
          marginLeft: "480px",
          marginTop: "-30px",
          display: "flex",
          position: "fixed",
        }}
      >
        
      </Box>
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava2.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      James
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      Keep up the holistic advice, as I agree western medicine has denigrated
      the importance of health to some degree through its pharmaceutical
      approach. I know healing and curing myself of the migraines and VSS
      symptoms will take a while, but I am determined to be better than I am
      now. God bless you, and continue this amazing work. You are appreciated
      and admired for the help you put out for others.
    </Typography>
  </Paper>,
  <Paper
  key = "3"
    sx={{
      padding: "30px",
      borderRadius: "30px",
      backgroundColor: "#e6ffe6",
      display: "flex",
      flexDirection: "column",

      marginLeft: "50px",
      marginBottom: "10px",
      marginRight: '50px',
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
     
      {/* <Avatar
        sizes="large"
        alt="Remy Sharp"
        src={ava1.src}
        sx={{
          height: "70px",
          width: "70px",
        }}
      /> */}
      <Typography fontSize="28px" fontWeight="700" color="rgb(8,51,57)" sx = {{marginTop: '0px'}}>
      Nat
      </Typography>
    </Box>
    <Typography align="center" color="rgb(87, 87, 87)">
      My liver was hurting too, I&apos;ve now got that head pressure headache but it
      disappeared last week so I know it&apos;s getting better, I don&apos;t know what I
      would of done without coming across this channel, thought I was going
      insane but this all makes sense, life&apos;s a weird 1. I started following
      your protocol, and so far, I want to say thank you for giving me the
      strength and hope to take healing into my own hands. The pressure and
      stress of this all occurred within a month, but I have now realized I can
      and will be okay.
    </Typography>
  </Paper>,
];



function SectionSix() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box sx={{ height: "120vh", paddingTop: '100px', display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center', alignContent: 'center' }}>
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
        Listen To Our Patients
            </Typography>
            <Typography fontSize="60px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Community Testimonials
            </Typography>
      <AliceCarousel
        mouseTracking
        items={items}
        key = {items}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '800'
        animationDuration={2500}
      />
      {/* <Button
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
                // marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button> */}
    </Box>
    </Box>
    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

    <Box sx={{ paddingTop: '50px', display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center', alignContent: 'center' }}>
        <Typography align = 'center' fontSize="30px" fontWeight="300" color="rgb(8,51,57)">
        Listen To Our Patients
            </Typography>
            <Typography align = 'center' fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Community Testimonials
            </Typography>
      <AliceCarousel
        mouseTracking
        items={items2}
        key = {items2}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '800'
        animationDuration={2500}
      />
      {/* <Button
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
                // marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button> */}
    </Box>
    </Box>

    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

    <Box sx={{paddingTop: '100px', display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center', alignContent: 'center' }}>
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
        Listen To Our Patients
            </Typography>
            <Typography fontSize="60px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '50px'}}>
            Community Testimonials
            </Typography>
      <AliceCarousel
        mouseTracking
        items={items3}
        key = {items3}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '800'
        animationDuration={2500}
      />
      {/* <Button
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
                // marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button> */}
    </Box>
    </Box>
    </Box>
  );
}

export default SectionSix;
