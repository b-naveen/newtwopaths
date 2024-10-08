import Image from "next/image";
import localFont from "next/font/local";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import recover1 from "/public/images/recover1.png";
import recover2 from "/public/images/recover2.png";
import recover3 from "/public/images/recover3.png";

import styles from '../navBar.module.css'

export default function SectionOne() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "95vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
        <Grid2 container rowSpacing={1} columnSpacing={2}>
          <Grid2
            size={6}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              height: "95vh",
              flexDirection: "column",
              
              paddingLeft: "130px",
              // paddingRight: "120px",
            //   position: "absolute",
            }}
          >
            <Box>
            <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Recovery Programe
            </Typography>
            <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Are You Ready To Lead A More Vibrant Life?
            </Typography>
            <Typography fontSize="20px" fontWeight="400">
            Let’s rebuild your health with a personalized treatment plan so you can finally heal and fulfill your full potential.
            </Typography>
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
              Schedule a Free Call
            </Button>
            </Box>
          </Grid2>
          <Grid2 size={6} >
            
            <Box  sx = {{marginLeft: '50px', marginTop: '200px', display: 'flex', position: 'relative'}}>
              <Image
                src={recover1}
                width={150}
                height={150}
                alt="Picture of the author"
                quality={70}
                
                
              />
              </Box>
              <Box sx = {{marginLeft: '320px', marginTop: '-270px', position: 'relative', display: 'flex'}}>
              <Image
                src={recover2}
                width={250}
                height={250}
                alt="Picture of the author"
                quality={70}
              />
            </Box>
            <Box sx = {{marginLeft: '220px', marginTop: '30px', position: 'relative', display: 'flex'}}>
              <Image
                src={recover3}
                width={180}
                height={180}
                alt="Picture of the author"
                quality={70}
              />
            </Box>
          </Grid2>
        </Grid2>
      </Paper>
    </Box>
  );
}




