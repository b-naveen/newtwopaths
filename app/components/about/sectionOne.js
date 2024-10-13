import Image from "next/image";
import localFont from "next/font/local";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import about from "/public/images/about.png";
import recover2 from "/public/images/recover2.png";
import recover3 from "/public/images/recover3.png";
import sanjay from "/public/images/Sanjay6.png"
import styles from '../navBar.module.css'
import Link from "next/link";

export default function SectionOne() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          height: "95vh",
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "-7vh",
          display: 'flex',
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
          <Box
            sx={{
                width: '50vw',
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
            {/* <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Success
            </Typography> */}
            <Typography fontSize="81px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '40px', paddingTop: '20px'}}>
            About Us
            </Typography>
            <Typography fontSize="20px" fontWeight="400">
            Find out how TwoPaths has helped countless individuals regain control of their life.            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>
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
            </Link>
            </Box>
          <Box className={styles.imgAbout}  sx = {{width: '50vw', justifyContent: 'center', alignItems: 'center', display: 'flex', marginTop: '15px', marginLeft: '100px'}}>
            
              <Image
                src={about}
                width={400}
                height={400}
                alt="Picture of the author"
                quality={70}
                
                
              />
          </Box>
      </Paper>
    </Box>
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
            <Typography align = 'center' fontSize="60px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '70px', paddingBottom: '40px', paddingTop: '20px'}}>
            About Us
            </Typography>
            <Typography align = 'center' fontSize="20px" fontWeight="400">
            Find out how TwoPaths has helped countless individuals regain control of their life.            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>

            <Button
              variant="outlined"
              sx={{
                borderRadius: "50px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                backgroundColor: "green",
                paddingLeft: "20px",
                paddingRight: "20px",
                height: "40px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "50px",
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
            <Typography fontSize="81px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '40px', paddingTop: '20px'}}>
            About Us
            </Typography>
            <Typography align = 'center' fontSize="20px" fontWeight="400">
            Find out how TwoPaths has helped countless individuals regain control of their life.            </Typography>
            <Link href = 'https://calendly.com/twolifepath'>

            <Button
              variant="outlined"
              sx={{
                borderRadius: "50px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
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
            </Link>
            
          </Box>
          <Box
           sx = {{marginTop: 'auto', position: 'relative'}}
           >
<div
            className = {styles.imgTab}
              
            >
              <Image
                src={about}
                width={300}
                height={300}
                alt="Picture of the author"
                quality={70}
                style = {{marginBottom: '50px'}}
                
              />
            </div>
          </Box>
         
        </Box>
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}
