"use client";
import * as React from "react";
import PropTypes from "prop-types";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CssBaseline from "@mui/material/CssBaseline";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Image from "next/image";
import logo from "/public/logos/logo.svg";
import { Button, Grid2 } from "@mui/material";
import styles from "./navBar.module.css";
import Link from 'next/link'
// import SideBar from ;
import dynamic from 'next/dynamic'
 
const SideBar = dynamic(() => import("./mobileNav/menu"), { ssr: false })
function ElevationScroll(props) {
  const { children, window } = props;

  // Note that you normally won't need to set the window ref as useScrollTrigger
  // will default to window.
  // This is only being set here because the demo is in an iframe.
  const trigger = useScrollTrigger([
    {
      disableHysteresis: true,
      threshold: 0,
      target: window ? window() : undefined,
    },
  ]);
  

  return children
    ? React.cloneElement(children, {
        elevation: trigger ? 4 : 0,
      })
    : null;
}

ElevationScroll.propTypes = {
  children: PropTypes.element,
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func,
};

export default function ElevateAppBar(props) {

  const [scroll, setScroll] = React.useState(false)
  const onScroll = React.useCallback(event => {
    const { scrollY } = window;
    if(scrollY != 0){
      setScroll(true)
    }else {
      setScroll(false)
    }
}, []);

React.useEffect(() => {
  //add eventlistener to window
  window.addEventListener("scroll", onScroll, { passive: true });
  // remove event on unmount to prevent a memory leak with the cleanup
  return () => {
     window.removeEventListener("scroll", onScroll, { passive: true });
  }
}, []);

let navColor = 'rgb(255, 0, 0, 0)'
let topSpace = '30px'

if(scroll === true){
  navColor = "white"
  topSpace = "20px"
} else {
  navColor = "rgb(255, 0, 0, 0)"
  topSpace = "30px"
}

  return (
    <React.Fragment>
      <CssBaseline />
      <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
      <ElevationScroll {...props}>
        <AppBar sx={{ bgcolor: `${navColor}` }}>
          <Toolbar sx={{ paddingTop: `${topSpace}`, paddingBottom:'10px' }}>
            <Grid2
              container
              rowSpacing={1}
              columnSpacing={{ xs: 1, sm: 2, md: 3 }}
              sx={{ width: "100vw" }}
            >
              <Grid2
                size={2}
                sx={{
                  display: "flex",
                  flexDirection: "rows",
                  alignItems: "center",
                  paddingLeft: "20px",
                }}
              >
                <Link href="/">
                <Box sx = {{display: 'flex', alignItems: 'center'}}>
                <Image
                  src={logo}
                  width={50}
                  height={50}
                  alt="Picture of the author"
                />
                <Typography
                  fontSize={30}
                  fontWeight={300}
                  sx={{ color: "grey", paddingLeft: "10px" }}
                >
                  TwoPaths
                </Typography>
                </Box>
                </Link>
              </Grid2>
              <Grid2
                size={10}
                sx={{ display: "flex", justifyContent: "flex-end", alignItems: 'center' }}
              >
                <Link href="/">
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Home
                </Button>
                </Link>
                <Link href="/recoveryPrograme">
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Recovery Program
                </Button>    
                </Link>  
                <Link href="/successStories">         
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Success Stories
                </Button>   
                </Link>       
                <Link href="/aboutUs">      
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '25px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  About Us
                </Button>     
                </Link>        
                <Link href="/blog">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Blog Posts
                </Button>    
                </Link>         
                <Link href="/freeGuide">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Free Guide
                </Button>    
                </Link>         
                <Link href="/donations">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Donate
                </Button>    
                </Link>   
                <Link href="/faq">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  FAQs
                </Button>    
                </Link>               
                <Link href="/contactUs">      
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: "50px",
                    color: "green",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "15px",
                    marginRight: '50px',
                    borderColor: 'green',
                    paddingLeft: '20px',
                    paddingRight: '20px',
                    height: '40px',
                    "&:hover": {
                      backgroundColor: "green",
                      color: "white",
                      
                    },
                  }}
                >
                  Get in Touch
                </Button>
                </Link>
              </Grid2>
            </Grid2>
          </Toolbar>
        </AppBar>
      </ElevationScroll>
      <Toolbar />
      </Box>


      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <ElevationScroll {...props}>
          <AppBar sx={{ bgcolor: "rgb(0,0,0, 0.3)" }}>
            <Toolbar>
              <Box sx = {{width: '100vw', display: 'flex', alignItems: 'center'}}>
                  <SideBar />
                <Box sx = {{display: 'flex', marginLeft: 'auto'}}>
                  <Link href="/">
                <Box sx = {{display: 'flex', alignItems: 'center'}}>
                <Image
                  src={logo}
                  width={40}
                  height={40}
                  alt="Picture of the author"
                />
                <Typography
                  fontSize={30}
                  fontWeight={300}
                  sx={{ color: "White", paddingLeft: "10px" }}
                >
                  TwoPaths
                </Typography>
                </Box>
                </Link>
                </Box>
                {/* <div style = {{marginLeft: '110px', marginTop: '5px'}}>
              <ContactPop/>

              </div> */}
              </Box>
            </Toolbar>
          </AppBar>
        </ElevationScroll>
      </Box>
      <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
      <ElevationScroll {...props}>
          <AppBar sx={{ bgcolor: "rgb(0,0,0, 0.3)" }}>
            <Toolbar>
              <Box sx = {{width: '100vw', display: 'flex', alignItems: 'center', zIndex: 2000}}>
                  <SideBar />
                <Box sx = {{display: 'flex', marginLeft: 'auto'}}>
                  <Link href="/">
                <Box sx = {{display: 'flex', alignItems: 'center'}}>
                <Image
                  src={logo}
                  width={40}
                  height={40}
                  alt="Picture of the author"
                />
                <Typography
                  fontSize={30}
                  fontWeight={300}
                  sx={{ color: "White", paddingLeft: "10px" }}
                >
                  TwoPaths
                </Typography>
                </Box>
                </Link>
                </Box>
                {/* <div style = {{marginLeft: '110px', marginTop: '5px'}}>
              <ContactPop/>

              </div> */}
              </Box>
            </Toolbar>
          </AppBar>
        </ElevationScroll>
</Box>
    </React.Fragment>
  );
}
