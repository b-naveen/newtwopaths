import Image from "next/image";
import localFont from "next/font/local";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
// import recover1 from "/public/images/recover1.png";
// import recover2 from "/public/images/recover2.png";
// import recover3 from "/public/images/recover3.png";

// import styles from '../navBar.module.css'
// import {client} from '@/sanity/lib/client'
// import groq from 'next-sanity'

// const query = groq`*[]`

const SectionOne = async () => {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "65vh",
          width: "96vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
          display: 'flex',
          justifyContent:'center',
          alignItems: 'center'
        }}
      >
        <Typography fontSize={81} fontWeight={700} color="rgb(8,51,57)">
        Blog Posts
      </Typography>
       
      </Paper>
    </Box>
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "65vh",
          width: "96vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
          display: 'flex',
          justifyContent:'center',
          alignItems: 'center'
        }}
      >
        <Typography align = 'center' fontSize={60} fontWeight={700} color="rgb(8,51,57)">
        Blog Posts
      </Typography>
       
      </Paper>
    </Box>
    </Box>

    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "65vh",
          width: "96vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
          display: 'flex',
          justifyContent:'center',
          alignItems: 'center'
        }}
      >
        <Typography fontSize={81} fontWeight={700} color="rgb(8,51,57)">
        Blog Posts
      </Typography>
       
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}

export default SectionOne;