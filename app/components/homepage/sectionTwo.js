"use client";
import { Box, Grid2, Paper, Typography } from "@mui/material";
import React from "react";
import FoundationIcon from "@mui/icons-material/Foundation";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import NearMeIcon from "@mui/icons-material/NearMe";
import CountUp from "react-countup";

function SectionTwo() {
  return (
    <Box>
      <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box
      sx={{
        // height: "130vh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        marginTop: '50px'
      }}
    >
      <Typography fontSize={40} fontWeight={400} color="rgb(8,51,57)">
        Welcome to
      </Typography>
      <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)">
        TwoPaths Health
      </Typography>
      {/* <Typography fontSize = {18} fontWeight = {400} color = 'rgb(8,51,57)' align = 'center'  sx = {{width: '55vw'}}>
        This is also a place for conversation around the topics of current medical treatments for chronic illness. We are interested in awakening together and bringing about change in chaotic times.
        </Typography> */}
      <Grid2
        container
        spacing={0}
        sx={{
          display: "flex",
          flexDirection: "row",
          width: "80vw",
          paddingTop: "50px",
        }}
      >
        <Grid2
          item
          size={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <FoundationIcon style={{ color: "rgb(8,51,57)", fontSize: "50" }} />
          <Typography
            fontSize={22}
            fontWeight={700}
            sx={{ color: "rgb(8,51,57)" }}
          >
            Pillars
          </Typography>
          <Typography
            fontSize={18}
            align="center"
            sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
          >
            The
            pillars are the backone of the program and provide a foundation for
            healing from chronic illness
          </Typography>
        </Grid2>
        <Grid2
          item
          size={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <DirectionsRunIcon
            style={{ color: "rgb(8,51,57)", fontSize: "50" }}
          />
          <Typography
            fontSize={22}
            fontWeight={700}
            sx={{ color: "rgb(8,51,57)" }}
          >
            Exercises
          </Typography>
          <Typography
            fontSize={18}
            align="center"
            sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
          >
            Brain retraining, vagus nerve, somatic experiencing, and other exercises designed to regulate your nervous system{" "}
          </Typography>
        </Grid2>
        <Grid2
          item
          size={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <NearMeIcon style={{ color: "rgb(8,51,57)", fontSize: "50" }} />
          <Typography
            fontSize={22}
            fontWeight={700}
            sx={{ color: "rgb(8,51,57)" }}
          >
          Support
          </Typography>
          <Typography
            fontSize={18}
            align="center"
            sx={{
              color: "rgb(87, 87, 87)",
              marginTop: "10px",
              marginBottom: "25px",
            }}
          >
            Learn from a team of practitioners and survivors who have been where you are{" "}
          </Typography>
        </Grid2>
      </Grid2>
      <Paper sx = {{padding: '40px', background: "#e6ffe6", marginTop: '100px', borderRadius: '30px' }}>
        <Typography
          fontSize={50}
          fontWeight={700}
          align="center"
          color="rgb(8,51,57)"
        >
          The Numbers Speak for Themselves.
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center", marginTop: '30px' }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              width: '30vw'
            }}
          >
            <CountUp
              end={5000}
              enableScrollSpy={true}
              style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
            />
            <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">People Helped</Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              width: '30vw'
            }}
          >
            <CountUp
              end={75}
              enableScrollSpy={true}
              style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
            />
            <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Positive Testimonials</Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              width: '30vw'
            }}
          >
            <CountUp
              end={60}
              enableScrollSpy={true}
              style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
            />
            <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Course Members</Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
    </Box>
    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

<Box
  sx={{
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    marginTop: '50px'
  }}
>
  <Typography fontSize={30} fontWeight={400} color="rgb(8,51,57)">
    Welcome to
  </Typography>
  <Typography align = "center" fontSize={40} fontWeight={700} color="rgb(8,51,57)">
    TwoPaths Health
  </Typography>
  {/* <Typography fontSize = {18} fontWeight = {400} color = 'rgb(8,51,57)' align = 'center'  sx = {{width: '55vw'}}>
    This is also a place for conversation around the topics of current medical treatments for chronic illness. We are interested in awakening together and bringing about change in chaotic times.
    </Typography> */}
  <Grid2
    container
    spacing={0}
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: 'center',
      alignItems: 'center',
      width: "80vw",
      paddingTop: "0px",
    }}
  >
    
      <FoundationIcon style={{ color: "rgb(8,51,57)", fontSize: "50", marginTop: '30px' }} />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
        Pillars
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
      >
        The
        pillars are the backone of the program and provide a foundation for
        healing from chronic illness
      </Typography>
    
      <DirectionsRunIcon
        style={{ color: "rgb(8,51,57)", fontSize: "50", marginTop: '30px' }}
      />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
        Exercises
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
      >
        Brain retraining, vagus nerve, somatic experiencing, and other exercises designed to regulate your nervous system{" "}
      </Typography>
    
      <NearMeIcon style={{ color: "rgb(8,51,57)", fontSize: "50", marginTop: '30px' }} />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
      Support
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{
          color: "rgb(87, 87, 87)",
          marginTop: "10px",
          marginBottom: "25px",
        }}
      >
        Learn from a team of practitioners and survivors who have been where you are{" "}
      </Typography>
  </Grid2>
  <Paper sx = {{padding: '40px', background: "#e6ffe6", marginTop: '50px', borderRadius: '30px' }}>
    <Typography
      fontSize={40}
      fontWeight={700}
      align="center"
      color="rgb(8,51,57)"
    >
      The Numbers Speak for Themselves.
    </Typography>
    <Box sx={{ display: "flex", justifyContent: "center", marginTop: '30px', flexDirection: 'column', alignItems: 'center'
     }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CountUp
          end={5000}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">People Helped</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CountUp
          end={75}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Positive Testimonials</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CountUp
          end={60}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Course Members</Typography>
      </Box>
    </Box>
  </Paper>
</Box>
</Box>
<Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

<Box
  sx={{
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    marginTop: '100px'
  }}
>
  <Typography fontSize={40} fontWeight={400} color="rgb(8,51,57)">
    Welcome to
  </Typography>
  <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)">
    TwoPaths Health
  </Typography>
  {/* <Typography fontSize = {18} fontWeight = {400} color = 'rgb(8,51,57)' align = 'center'  sx = {{width: '55vw'}}>
    This is also a place for conversation around the topics of current medical treatments for chronic illness. We are interested in awakening together and bringing about change in chaotic times.
    </Typography> */}
  <Grid2
    container
    spacing={0}
    sx={{
      display: "flex",
      flexDirection: "row",
      width: "90vw",
      paddingTop: "50px",
      marginBottom: '50px'
    }}
  >
    <Grid2
      item
      size={4}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FoundationIcon style={{ color: "rgb(8,51,57)", fontSize: "50" }} />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
        Pillars
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
      >
        The
        pillars are the backone of the program and provide a foundation for
        healing from chronic illness
      </Typography>
    </Grid2>
    <Grid2
      item
      size={4}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <DirectionsRunIcon
        style={{ color: "rgb(8,51,57)", fontSize: "50" }}
      />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
        Exercises
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
      >
        Brain retraining, vagus nerve, somatic experiencing, and other exercises designed to regulate your nervous system{" "}
      </Typography>
    </Grid2>
    <Grid2
      item
      size={4}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <NearMeIcon style={{ color: "rgb(8,51,57)", fontSize: "50" }} />
      <Typography
        fontSize={22}
        fontWeight={700}
        sx={{ color: "rgb(8,51,57)" }}
      >
      Support
      </Typography>
      <Typography
        fontSize={18}
        align="center"
        sx={{
          color: "rgb(87, 87, 87)",
          marginTop: "10px",
          marginBottom: "25px",
        }}
      >
        Learn from a team of practitioners and survivors who have been where you are{" "}
      </Typography>
    </Grid2>
  </Grid2>
  <Paper sx = {{ background: "#e6ffe6", marginTop: '100px', borderRadius: '30px', paddingTop: '30px', paddingBottom: '30px', margin: '3px' }}>
    <Typography
      fontSize={50}
      fontWeight={700}
      align="center"
      color="rgb(8,51,57)"
    >
      The Numbers Speak for Themselves.
    </Typography>
    <Box sx={{ display: "flex", justifyContent: "center", marginTop: '30px' }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: '30vw'
        }}
      >
        <CountUp
          end={5000}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">People Helped</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: '35vw'
        }}
      >
        <CountUp
          end={75}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Positive Testimonials</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: '30vw'
        }}
      >
        <CountUp
          end={60}
          enableScrollSpy={true}
          style={{ fontSize: "80px", fontWeight: 500, color: "green" }}
        />
        <Typography fontSize = {30} fontWeight={500} color= "rgb(87, 87, 87)">Course Members</Typography>
      </Box>
    </Box>
  </Paper>
</Box>
</Box>
    </Box>

  );
}

export default SectionTwo;
