"use client"
import React from 'react'
import {data, data1, data2} from './dataList'
import { Box, Paper, Typography } from '@mui/material'
import ben from '/public/images/test1/ben.jpg'
import jake from '/public/images/test1/jake.jpg'
import robert from '/public/images/test1/robert.jpg'
import sophia from '/public/images/test1/sophia.jpg'
import tim from '/public/images/test1/tim.jpg'
import Image  from 'next/image'
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
// import {data1} from './dataList/data1'
import ben1 from '/public/images/test2/1.jpg'
import ben15 from '/public/images/test2/2.jpg'
import ben2 from '/public/images/test2/3.jpg'
import ben3 from '/public/images/test2/4.jpg'
import ben4 from '/public/images/test2/5.jpg'
import ben5 from '/public/images/test2/6.jpg'
import ben6 from '/public/images/test2/7.jpg'
import ben7 from '/public/images/test2/8.jpg'
import ben8 from '/public/images/test2/9.jpg'
import ben9 from '/public/images/test2/10.jpg'
import ben10 from '/public/images/test2/11.jpg'
import ben11 from '/public/images/test2/12.jpg'
import ben12 from '/public/images/test2/13.jpg'
import ben13 from '/public/images/test2/14.jpg'
import ben14 from '/public/images/test2/15.jpg'
import ooo1 from '/public/images/test3/ooo1.jpg'
import ooo2 from '/public/images/test3/ooo2.jpg'
import ooo3 from '/public/images/test3/ooo3.jpg'
import ooo4 from '/public/images/test3/ooo4.jpg'
import ooo5 from '/public/images/test3/ooo5.jpg'
import ooo6 from '/public/images/test3/ooo6.jpg'
import ooo7 from '/public/images/test3/ooo7.jpg'
import ooo8 from '/public/images/test3/ooo8.jpg'
import ooo9 from '/public/images/test3/ooo9.jpg'
import ooo10 from '/public/images/test3/ooo10.jpg'
import ooo11 from '/public/images/test3/ooo11.jpg'
import ooo12 from '/public/images/test3/ooo12.jpg'
import ooo13 from '/public/images/test3/ooo13.jpg'
import ooo14 from '/public/images/test3/ooo14.jpg'

import q1 from '/public/images/test4/q1.jpg'
import q2 from '/public/images/test4/q2.jpg'
import q3 from '/public/images/test4/q3.jpg'
import q4 from '/public/images/test4/q4.jpg'
import q5 from '/public/images/test4/q5.jpg'
import q6 from '/public/images/test4/q6.jpg'
import q7 from '/public/images/test4/q7.jpg'
import q8 from '/public/images/test4/q8.jpg'
import q9 from '/public/images/test4/q9.jpg'
import q10 from '/public/images/test4/q10.jpg'
import q11 from '/public/images/test4/q11.jpg'
import q12 from '/public/images/test4/q12.jpg'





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
    />,
   
  ]

  const items1 = [
    <Image key = '6'
    src= {ben1.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '7'
    src= {ben2.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '8'
    src= {ben3.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '9'
    src= {ben4.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '10'
    src= {ben5.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'a'
    src= {ooo1.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'b'
    src= {ooo2.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'c'
    src= {ooo3.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'f'
    src= {ooo4.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'e'
    src= {ooo5.src}
    width = {400}
    height = {400}
    alt = 'text'
    />
  ]

  const items2 = [
    <Image key = '11'
    src= {ben10.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '12'
    src= {ben6.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '13'
    src= {ben7.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '14'
    src= {ben8.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '15'
    src= {ben9.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'k'
    src= {ooo6.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'j'
    src= {ooo7.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'i'
    src= {ooo8.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'h'
    src= {ooo9.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'g'
    src= {ooo10.src}
    width = {400}
    height = {400}
    alt = 'text'
    />
  ]

  const items3 = [
    <Image key = '16'
    src= {ben11.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '17'
    src= {ben12.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '18'
    src= {ben13.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '19'
    src= {ben14.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '20'
    src= {ben15.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'w'
    src= {ooo11.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'v'
    src= {ooo12.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'y'
    src= {ooo13.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'x'
    src= {ooo14.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    
  ]

  const items4 = [
    <Image key = 'qq'
    src= {q1.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '1q'
    src= {q2.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '1q'
    src= {q3.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '19q'
    src= {q4.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = '20q'
    src= {q5.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'wq'
    src= {q6.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'vq'
    src= {q7.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'yq'
    src= {q8.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'xq'
    src= {q9.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    <Image key = 'xqq'
    src= {q10.src}
    width = {400}
    height = {400}
    alt = 'text'
    />, <Image key = '1q2'
    src= {q11.src}
    width = {400}
    height = {400}
    alt = 'text'
    />, <Image key = 'qx'
    src= {q12.src}
    width = {400}
    height = {400}
    alt = 'text'
    />,
    
  ]

function SectionThree() {

    console.log(data, data1)

    return (
        <Box sx = {{display: 'flex', flexDirection: 'column', padding: '20px'}}>
            {/* <Typography align = 'center'
        fontSize="40px"
        fontWeight="700"
        color="rgb(8,51,57)"
        sx={{ lineHeight: "50px", paddingBottom: "50px", paddingTop: "50px" }}
      >
       Program Testimonials
      </Typography>
            <Box sx = {{display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '40px'}}>
            <AliceCarousel
        mouseTracking
        items={items}
        key = {items}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '1000'
      />
      </Box> */}
      {/* <Typography align = 'center'
        fontSize="60px"
        fontWeight="700"
        color="rgb(8,51,57)"
        sx={{ lineHeight: "50px", paddingBottom: "50px", paddingTop: "50px" }}
      >
       Community Testimonials
      </Typography> */}
      {/* <Box sx = {{display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '40px'}}> */}
      <AliceCarousel
        mouseTracking
        items={items1}
        key = {items1}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '1000'
        animationDuration={2500}
        style = {{padding: '20px'}}
      />
      {/* </Box> */}
      {/* <Box sx = {{display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '40px'}}> */}
      <AliceCarousel
        mouseTracking
        items={items2}
        key = {items2}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '1000'
        animationDuration={2500}

      />
      {/* </Box> */}
      {/* <Box sx = {{display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '40px'}}> */}
      <AliceCarousel
        mouseTracking
        items={items3}
        key = {items3}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '1000'
        animationDuration={2500}

      />
       <AliceCarousel
        mouseTracking
        items={items4}
        key = {items4}
        responsive={responsive}
        controlsStrategy="alternate"
        infinite= {true}
        autoPlay = {true}
        disableButtonsControls = {true}
        autoPlayInterval = '1000'
        animationDuration={2500}

      />
      {/* </Box> */}
            {/* <Box sx = {{width: '50vw', paddingLeft: '100px', paddingRight: '10px'}}>
{data.map(item => (
    <Paper key = {item.text}  sx = {{padding: '30px', borderRadius: '30px', marginBottom: '30px', boxShadow: "rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px"}}>
        <Typography color="rgb(87,87,87)" fontSize = '16px' fontWeight={300} sx = {{marginBottom: '20px'}}>
            {item.text}
        </Typography>
        <Typography fontSize = '20px' fontWeight= {700} color='rgb(8,51,57)'>
            {item.name}
        </Typography>
    </Paper>
))}
            </Box>
            <Box sx = {{width: '50vw', paddingLeft: '10px', paddingRight: '100px'}}>
            {data1.map(item => (
    <Paper key = {item.text}  sx = {{padding: '30px', borderRadius: '30px', marginBottom: '30px', boxShadow: "rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px"}}>
        <Typography color="rgb(87,87,87)" fontSize = '16px' fontWeight={300} sx = {{marginBottom: '20px'}}>
            {item.text}
        </Typography>
        <Typography fontSize = '20px' fontWeight= {700} color='rgb(8,51,57)'>
            {item.name}
        </Typography>
    </Paper>
))}
            </Box> */}
            
        
        
        </Box>
    )
}

export default SectionThree



// {data2.map(item => (
//     <Paper key = {item.text}  sx = {{padding: '30px', borderRadius: '30px', marginBottom: '30px', marginRight: '100px', marginLeft: '100px', boxShadow: "rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px"}}>
//         <Typography color="rgb(87,87,87)" fontSize = '16px' fontWeight={300} sx = {{marginBottom: '20px'}}>
//             {item.text}
//             <br></br>
//             <br></br>
//             {/* {item1.text}
//             <br></br>
//             <br></br>
//             {item2.text} */}
//         </Typography>
//         <Typography fontSize = '20px' fontWeight= {700} color='rgb(8,51,57)'>
//             {item.name}
//         </Typography>
//     </Paper>
// ))}