import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import person from "/public/images/sanjay5.png";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

function SectionTwo() {
  return (
    <Box>
      <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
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
          Precision Health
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


    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        padding: "10px",
        marginTop: '30px',
        flexDirection: 'column'
      }}
    >
      
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Typography fontSize="30px" fontWeight="300" color="rgb(8,51,57)">
          Our Recovery Plan
        </Typography>
        <Typography
          fontSize="40px"
          fontWeight="700"
          color="rgb(8,51,57)"
          align = 'center'
          sx={{ lineHeight: "50px", paddingBottom: "20px" }}
        >
          Precision Health
        </Typography>
        <Box
        sx={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          // paddingLeft: "50px",
          // paddingTop: '50px'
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
      <Divider variant="inset" sx = {{background: 'rgb(8,51,57)', height: '2px', marginLeft: '-0px', marginTop: '0px', width: '330px'}} />

        <Typography
          fontSize={20}
          fontWeight={300}
          align="center"
          sx={{ color: "rgb(87, 87, 87)", marginTop: "10px", padding: '20px'}}
        >
          Health is an individual journey, therefore our services are entirely
          personalised and include any combination of the following:{" "}
        </Typography>
        <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', paddingRight: '20px', paddingLeft: '20px' }}>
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


    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        padding: "10px",
        marginTop: '50px'
      }}
    >
      <Box
        sx={{
          width: "50vw",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          // paddingLeft: "50px",
          paddingTop: '80px'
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
        <Typography fontSize="30px" fontWeight="300" color="rgb(8,51,57)">
          Our Recovery Plan
        </Typography>
        <Typography
          fontSize="45px"
          fontWeight="700"
          color="rgb(8,51,57)"
          sx={{ lineHeight: "50px", paddingBottom: "20px" }}
        >
          Precision Health
        </Typography>
        <Typography
          fontSize={20}
          fontWeight={300}
          align="left"
          sx={{ color: "rgb(87, 87, 87)", marginTop: "10px"}}
        >
          Health is an individual journey, therefore our services are entirely
          personalised and include any combination of the following:{" "}
        </Typography>
        <Box sx = {{display: 'flex'}}>
        <Box sx = {{marginRight: '0px'}}>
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
    <Divider variant="fullWidth" sx = {{background: 'rgb(8,51,57)', height: '2px', marginBottom: '50px', marginTop: '-10px'}} />
    </Box>
    </Box>
  );
}

export default SectionTwo;
