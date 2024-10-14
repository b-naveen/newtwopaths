import { Grid2, Paper, Typography } from "@mui/material";
import React from "react";
import cyprus from '/public/images/cyprus.webp'
import med from '/public/images/medinstitute.webp'
import Image from "next/image";

function SectionSeven() {
  return (
    <Paper sx = {{background: "#e6ffe6", display: 'flex', padding: '30px', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRadius: '30px', margin: '20px'}}>
      <Typography align = 'center' fontSize="60px" fontWeight="700" color="rgb(8,51,57)">
              Our Partners
            </Typography>
      <Grid2
        container
        spacing={{ xs: 5, md:20
         }}
        columns={{ xs: 4, sm: 8, md: 12 }}
        sx = {{marginTop: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center'}}
      >
        <Grid2 size={{ xs: 4, sm: 4, md: 6 }}>
          <Image src = {cyprus.src} width = {300} height = {300} alt = 'img'/>
        </Grid2>
      
      <Grid2 size={{ xs: 4, sm: 4, md: 6 }}>
      <Image src = {med.src} width = {300} height = {300} alt = 'img'/>
        </Grid2>
        </Grid2>
    </Paper>
  );
}

export default SectionSeven;
