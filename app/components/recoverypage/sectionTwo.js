import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import person from "/public/images/sanjay5.png";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

function SectionTwo() {
  return (
    <Box>
    <Box
      sx={{
        height: "120vh",
        display: "flex",
        justifyContent: "center",
        padding: "10px",
        margin: '0px'
      }}
    >
      <Box
        sx={{
          width: "50vw",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          paddingLeft: "50px",
          paddingTop: '50px'
        }}
      >
        <Image
          src={person}
          width={420}
          height={420}
          alt="Picture of the author"
          quality={70}
        />
      </Box>
      <Box
        sx={{
          width: "50vw",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexDirection: "column",
        }}
      >
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
          Our Recovery Plan
        </Typography>
        <Typography
          fontSize="55px"
          fontWeight="700"
          color="rgb(8,51,57)"
          sx={{ lineHeight: "50px", paddingBottom: "20px" }}
        >
          Individualised Health
        </Typography>
        <Typography
          fontSize={20}
          fontWeight={300}
          align="left"
          sx={{ color: "rgb(87, 87, 87)", marginTop: "10px", width: "28vw" }}
        >
          Health is an individual journey, therefore our services are entirely
          personalised and include any combination of the following:{" "}
        </Typography>
        <Box sx = {{display: 'flex'}}>
        <Box sx = {{width: '40vw', marginRight: '20px'}}>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          12 or 24 week Two Paths step by step plan to recovery
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Access to the Two Paths members area
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Bi-Weekly live Q&A online calls
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Two Paths community support
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Practitioner Selected Supplements
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Access to our GLOBAL database of specialists who operate INDEPENDENT of governments and pharmaceutical company influence
          </Typography>
        </Box>
        </Box>
        </Box>
      </Box>
      
    </Box>
    <Divider variant="inset" sx = {{background: 'rgb(8,51,57)', height: '2px', width: '1200px', marginBottom: '50px', marginTop: '-80px'}} />
    </Box>
  );
}

export default SectionTwo;
