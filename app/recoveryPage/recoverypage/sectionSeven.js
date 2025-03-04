"use client"
import React from 'react'
import ben from '/public/images/test1/ben.jpg'
import jake from '/public/images/test1/jake.jpg'
import robert from '/public/images/test1/robert.jpg'
import sophia from '/public/images/test1/sophia.jpg'
import tim from '/public/images/test1/tim.jpg'
import Image  from 'next/image'
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Box, Paper, Typography } from '@mui/material'


const responsive = {
    0: { items: 1 },
    568: { items: 2 },
    1024: { items: 3 },
  };

const items = [
    <Image key = '1'
    src= {ben.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '2'
    src= {jake.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '3'
    src= {robert.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '4'
    src= {sophia.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '5'
    src= {tim.src}
    width = {400}
    height = {400}
    alt = 'text'
    />
  ]



  
function SectionSeven() {
    return (
        <Box sx = {{display: 'flex', flexDirection: 'column', marginTop: '50px', justifyContent: 'center', alignItems: 'center', padding: '20px'}}>
        <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems:'center', marginBottom: '50px'}}>
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
        Listen To Our Patients
            </Typography>
            <Typography align = 'center' fontSize="60px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '0px'}}>
            Program Testimonials
            </Typography>
            </Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block'} }}>
              <Paper elevation={5} sx ={{width: '80vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '30px', borderRadius: '30px',background: "#e6ffe6", marginBottom: '50px'}}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent' }}>
          How James used the program to Heal Visual Snow 
          </Typography>
          
 <iframe src="https://drive.google.com/file/d/1-4p410sLEwUPCdhZizSJhx2pAcyBo6JY/preview" width="940" height="580" allow="autoplay" style = {{marginBottom: '50px'}}></iframe>
 </Paper>
        </Box>
        <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none'} }}>
        <Paper elevation={5} sx ={{width: '95vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '30px', borderRadius: '30px',background: "#e6ffe6", marginBottom: '50px'}}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent' }}>
          How James used the program to Heal Visual Snow 
          </Typography>
 <iframe src="https://drive.google.com/file/d/1-4p410sLEwUPCdhZizSJhx2pAcyBo6JY/preview" width="740" height="440" allow="autoplay" style = {{marginBottom: '50px'}}></iframe>
 </Paper>
        </Box>
        <Box sx={{ display: { xs: 'block', sm: 'none'} }}>
        <Paper elevation={5} sx ={{width: '95vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '30px', borderRadius: '30px',background: "#e6ffe6", marginBottom: '50px'}}>
                        <Typography align='center' fontSize='30px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent' }}>
          How James used the program to Heal Visual Snow 
          </Typography>
 <iframe src="https://drive.google.com/file/d/1-4p410sLEwUPCdhZizSJhx2pAcyBo6JY/preview" width="340" height="240" allow="autoplay" style = {{marginBottom: '50px'}}></iframe>
 </Paper>
        </Box>

        {/* <Box sx = {{display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '40px'}}> */}
        <AliceCarousel
    mouseTracking
    items={items}
    key = {items}
    responsive={responsive}
    controlsStrategy="alternate"
    infinite= {true}
    autoPlay = {true}
    disableButtonsControls = {true}
    // autoPlayInterval = '1000'
    animationDuration={2500}
  />
  {/* </Box> */}
  </Box>
    )
}

export default SectionSeven
