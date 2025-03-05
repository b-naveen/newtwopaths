// 'use client'
// import { Box, Button, Paper, Typography } from "@mui/material";
// import React from "react";
// import logo from "/public/logos/logo.svg";
// import Image from "next/image";
// import { px } from "framer-motion";
// import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
// import Link from "next/link";
// import CountUp from "react-countup";
// import newBadge from "/public/images/newBadge.PNG";
// import SectionOne from "./sectionOne"
// import greenBack from "/public/images/problems/green.png"


// function RecoveryAcademy() {
//   return (
//     <Box sx = {{backgroundImage: `url(${greenBack.src})`}}>
//         <SectionOne/>
//     <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
//     <Box sx={{ display: "flex", justifyContent:'center' }}>
//       <Box sx={{ width: "90vw" }}>
//         <Paper
//           sx={{
//             background: "#e6ffe6",
//             padding: "50px",
//             borderRadius: "30px",
//             // margin: "50px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "cente",
//             alignItems: "center",
//             marginTop: '-50px',
//             marginBottom: '50px'
//           }}
//         >
//             <Box sx = {{display: 'flex', justifyContent: 'center', width: '90vw'}}>
          
//           <Image src={logo.src} height={80} width={80} alt="img" style = {{}}/>
//           </Box>
//           <Typography fontSize={40} fontWeight={700}>
//             Recovery Academy
//           </Typography>
//           <Typography fontSize={40} fontWeight={700}>
//             €129/month
//           </Typography>
         
//           <Typography
//             align="center"
//             fontSize={22}
//             fontWeight={500}
//             sx={{ lineHeight: "25px" }}
//           >
//             Designed for people who have already taken part in the TwoPaths Recovery Program.
//           </Typography>
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "flex-start",
//             }}
//           >
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "30px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to the TwoPaths Recovery Academy.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 marginTop: '10px',
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 One consultancy  call with Sanjay a month.
//               </Typography>
//             </Box>
                        
            
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "flex-start",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to our GLOBAL database of doctors and medical specialists
//                 who operate INDEPENDENT of governments and pharmaceutical
//                 company influence
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Monthly tips/support from our two paths coaches.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Requirement: Should have taken part in the TwoPaths Recovery Program.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 This is a monthly recurring plan. (Can be cancelled at any time)
//               </Typography>
//             </Box>
//             <Typography
//               align="center"
//               fontSize={22}
//               fontWeight={500}
//               sx={{ lineHeight: "25px", marginTop: "30px" }}
//             >
//               No consultation fee or tests required{" "}
//             </Typography>
//           </Box>
//           <Box
//         sx={{
//           display: "flex",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           width: '35vw'
//         }}
//       >
//       {/* <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography> */}

//         {/* <CountUp
//           end={2}
//           enableScrollSpy={true}
//           style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
//         /> */}
//       </Box>
//                 <Link href="https://buy.stripe.com/00g7uZ1085Fj0VObIJ">

//           <Button
//             variant="outlined"
//             sx={{
//               borderRadius: "50px",
//               color: "white",
//               textTransform: "none",
//               fontWeight: "300",
//               fontSize: "15px",
//               backgroundColor: "green",
//               paddingLeft: "20px",
//               paddingRight: "20px",
//               height: "40px",
//               boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
//               marginTop: "50px",
//               "&:hover": {
//                 backgroundColor: "rgb(8,51,57)",
//                 color: "white",
//                 boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
//                 marginTop: "20px",
//                 fontSize: "18px",
//               },
//             }}
//           >
//             Join Now
//           </Button>
         
//           </Link>
//         </Paper>
//       </Box>
    
//       </Box>      
//       </Box>


//       <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
//       <Box sx={{ display: "flex", flexDirection:'column' }}>
//       <Box sx={{ }}>
//         <Paper
//           sx={{
//             background: "#e6ffe6",
//             padding: "20px",
//             borderRadius: "30px",
//             margin: "10px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "cente",
//             alignItems: "center",
//           }}
//         >
//             <Box sx = {{display: 'flex', justifyContent: 'center', width: '80vw'}}>
          
          
//           </Box>
//           <Image src={logo.src} height={80} width={80} alt="img" style = {{marginTop: '50px'}}/>
//           <Typography align = 'center' fontSize={35} fontWeight={700}>
//             Recovery Academy
//           </Typography>
//           <Typography fontSize={40} fontWeight={700}>
//             €129/month
//           </Typography>
          
//           <Typography
//             align="center"
//             fontSize={22}
//             fontWeight={500}
//             sx={{ lineHeight: "25px" }}
//           >
//             Designed for those who have already taken part in the TwoPaths Recovery Program.
//           </Typography>
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "flex-start",
//             }}
//           >
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "30px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to the TwoPaths Recovery Academy.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 marginTop: '10px',
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 One consultancy  call with Sanjay a month.
//                               </Typography>
//             </Box>
            
            
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "flex-start",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to our GLOBAL database of doctors and medical specialists
//                 who operate INDEPENDENT of governments and pharmaceutical
//                 company influence
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Monthly tips/support from our two paths coaches.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Requirement: Should have taken part in the TwoPaths Recovery Program.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 This is a monthly recurring plan. (Can be cancelled at any time)
//               </Typography>
//             </Box>
//             <Typography
//               align="center"
//               fontSize={22}
//               fontWeight={500}
//               sx={{ lineHeight: "25px", marginTop: "30px" }}
//             >
//               No consultation fee or tests required{" "}
//             </Typography>
//           </Box>
//           <Box
//         sx={{
//           display: "flex",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           width: '80vw'
//         }}
//       >
//       {/* <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

//         <CountUp
//           end={2}
//           enableScrollSpy={true}
//           style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
//         /> */}
//       </Box>
//           <Link href="https://buy.stripe.com/00g7uZ1085Fj0VObIJ">
//           <Button
//             variant="outlined"
//             sx={{
//               borderRadius: "50px",
//               color: "white",
//               textTransform: "none",
//               fontWeight: "300",
//               fontSize: "15px",
//               backgroundColor: "green",
//               paddingLeft: "20px",
//               paddingRight: "20px",
//               height: "40px",
//               boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
//               marginTop: "50px",
//               "&:hover": {
//                 backgroundColor: "rgb(8,51,57)",
//                 color: "white",
//                 boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
//                 marginTop: "20px",
//                 fontSize: "18px",
//               },
//             }}
//           >
//             Join Now
//           </Button>
//           </Link>
//         </Paper>
//       </Box>
     
//       </Box>

      
//       </Box>


//       <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
//       <Box sx={{ display: "flex", flexDirection: 'column' }}>
//       <Box sx={{ marginTop: '-300px'}}>
//         <Paper
//           sx={{
//             background: "#e6ffe6",
//             padding: "50px",
//             borderRadius: "30px",
//             margin: "50px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "cente",
//             alignItems: "center",

//           }}
//         >
//           <Box sx = {{display: 'flex', justifyContent: 'center', width: '90vw'}}>
          
          
//           </Box>
//           <Image src={logo.src} height={80} width={80} alt="img"/>
//           <Typography fontSize={40} fontWeight={700}>
//             Recovery Academy
//           </Typography>
//           <Typography fontSize={40} fontWeight={700}>
//             €129/month
//           </Typography>
         
//           <Typography
//             align="center"
//             fontSize={22}
//             fontWeight={500}
//             sx={{ lineHeight: "25px" }}
//           >
//             Designed for those who have already taken part in the TwoPaths Recovery Program.
//           </Typography>
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "flex-start",
//             }}
//           >
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "30px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to the TwoPaths Recovery Academy.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 marginTop: '10px',
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 One consultancy  call with Sanjay a month.
//                              </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Monthly tips/support from our two paths coaches.
//               </Typography>
//             </Box>
            
            
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "flex-start",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Access to our GLOBAL database of doctors and medical specialists
//                 who operate INDEPENDENT of governments and pharmaceutical
//                 company influence
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 Requirement: Should have taken part in the TwoPaths Recovery Program.
//               </Typography>
//             </Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 marginTop: "10px",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//               }}
//             >
//               <FiberManualRecordIcon />
//               <Typography
//                 fontSize={18}
//                 fontWeight={400}
//                 sx={{ marginLeft: "10px" }}
//               >
//                 This is a monthly recurring plan. (Can be cancelled at any time)
//               </Typography>
//             </Box>
//             <Typography
//               align="center"
//               fontSize={22}
//               fontWeight={500}
//               sx={{ lineHeight: "25px", marginTop: "30px" }}
//             >
//               No consultation fee or tests required{" "}
//             </Typography>
//           </Box>
//           <Box
//         sx={{
//           display: "flex",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           width: '80vw'
//         }}
//       >
//       {/* <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

//         <CountUp
//           end={2}
//           enableScrollSpy={true}
//           style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
//         /> */}
//       </Box>
//           <Link href="/https://buy.stripe.com/00g7uZ1085Fj0VObIJ">
//           <Button
//             variant="outlined"
//             sx={{
//               borderRadius: "50px",
//               color: "white",
//               textTransform: "none",
//               fontWeight: "300",
//               fontSize: "15px",
//               backgroundColor: "green",
//               paddingLeft: "20px",
//               paddingRight: "20px",
//               height: "40px",
//               boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
//               marginTop: "50px",
//               "&:hover": {
//                 backgroundColor: "rgb(8,51,57)",
//                 color: "white",
//                 boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
//                 marginTop: "20px",
//                 fontSize: "18px",
//               },
//             }}
//           >
//             Join Now
//           </Button>
//           </Link>
//         </Paper>
//       </Box>
     
//       </Box>

      
//       </Box>
//     </Box>
//   );
// }

// export default RecoveryAcademy;
