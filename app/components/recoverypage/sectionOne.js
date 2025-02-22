import Image from "next/image";
import localFont from "next/font/local";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import recover1 from "/public/images/recover2.png";
import recover2 from "/public/images/vibe1.jpg";
import recover3 from "/public/images/vibe2.jpg";
import sanjay2 from '/public/images/sanjay2.png'

import styles from '../navBar.module.css'
import Link from "next/link";

export default function SectionOne() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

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
              Recovery Program
            </Typography>
            <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Are you ready to change your life?            </Typography>
            <Typography fontSize="20px" fontWeight="400">
            Let’s rebuild your health with a personalized treatment plan so you can finally heal and fulfill your full potential.
            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                marginRight: "50px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "130px",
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
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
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


      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
      <Box sx = {{display: 'flex', justifyContent: 'center'}}>
    <Paper
        sx={{
          height: "110vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
         
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
        <Box  sx = {{width: '97vw',display: 'flex', flexDirection: 'row'}}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "110vh",
              flexDirection: "column",
              padding:'30px'
              // paddingLeft: "130px",
              // paddingRight: "120px",
              // position: "absolute",
            }}
          >
            <Typography align = 'center' fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Recovery Program
            </Typography>
            <Typography align = 'center' fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Are you ready to change your life?            </Typography>
            <Typography align = 'center' fontSize="20px" fontWeight="400">
            Let’s rebuild your health with a personalized treatment plan so you can finally heal and fulfill your full potential.
            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "200px",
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
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
            {/* <div
            className = {styles.imgMobile}
              // sx={{
              //   paddingTop: "30px",
              //   marginLeft: "700px",
              //   position: "relative",
              //   zIndex: "1000",
              // }}
            >
              <Image
                src={sanjay2}
                width={200}
                height={200}
                alt="Picture of the author"
                quality={100}
                
              />
            </div> */}
          </Box>
          {/* <Box  sx = {{width: '57vw', height: '97vh'}}>
            <div
            className = {styles.img}
              // sx={{
              //   paddingTop: "30px",
              //   marginLeft: "700px",
              //   position: "relative",
              //   zIndex: "1000",
              // }}
            >
              <Image
                src={sanjay2}
                width={500}
                height={500}
                alt="Picture of the author"
                quality={70}
                
              />
            </div>
        
          </Box> */}
        </Box>
      </Paper>
    </Box>
  </Box>


    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "95vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          // marginTop: "-7vh",
          
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
        <Box  sx = {{width: '97vw',display: 'flex', flexDirection: 'column', height: "95vh", alignItems: 'center', justifyContent: "center"}}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              paddingLeft: "130px",
              paddingRight: "120px",
              // position: "absolute",
              width:'97vw',
              height: '100vh'
            }}
          >
            <Typography align = 'center' fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Recovery Program
            </Typography>
            <Typography align = 'center' fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px'}}>
            Are you ready to change your life?            </Typography>
            <Typography align = 'center' fontSize="20px" fontWeight="400">
            Let’s rebuild your health with a personalized treatment plan so you can finally heal and fulfill your full potential.
            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: "10px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                marginRight: "50px",
                backgroundColor: "green",
                // paddingLeft: "20px",
                // paddingRight: "20px",
                height: "130px",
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
              <Typography sx = {{fontSize: '22px', fontWeight: '700'}}>
              See if our Recovery Program can solve your chronic symptoms
              </Typography>
              <Typography>
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
          </Box>
          <Box>
          <Box  sx = {{marginLeft: '50px', marginTop: '0px', display: 'flex', position: 'relative'}}>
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
            <Box sx = {{marginLeft: '220px', marginBottom: '20px', position: 'relative', display: 'flex'}}>
              <Image
                src={recover3}
                width={180}
                height={180}
                alt="Picture of the author"
                quality={70}
              />
            </Box>
            </Box>
        </Box>
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}




