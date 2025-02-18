'use client'
import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";
import logo from "/public/logos/logo.svg";
import Image from "next/image";
import { px } from "framer-motion";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import Link from "next/link";
import CountUp from "react-countup";

function Pricing() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
    <Box sx={{ display: "flex" }}>
      <Box sx={{ width: "50vw" }}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "50px",
            borderRadius: "30px",
            margin: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",
          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" />
          <Typography fontSize={40} fontWeight={700}>
            Standard Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €895
          </Typography>
         
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Designed for those who prefer a self-guided approach with support in
            a group setting
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                12 weeks step-by-step plan to recovery
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area (6 months){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists
                who operate INDEPENDENT of governments and pharmaceutical
                company influence
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Typography
              align="center"
              fontSize={22}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              No consultation fee or tests required{" "}
            </Typography>
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '35vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
                <Link href="https://buy.stripe.com/00g7uZ1085Fj0VObIJ">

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
            Join Now
          </Button>
         
          </Link>
        </Paper>
      </Box>
      <Box sx={{ width: "50vw" }}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "50px",
            borderRadius: "30px",
            margin: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",
          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" />
          <Typography fontSize={40} fontWeight={700}>
            Premium Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €2,495
          </Typography>
          
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Personalized Plan with 1:1 Support{" "}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                24 weeks step-by-step plan to recovery, personalized based on
                OAT testing{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area for 1 year{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Monthly 60-minute 1:1 calls with Sanjay (2 per month for the
                first 3 months and 1 per month thereafter){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Direct, unlimited access to Sanjay via chat for the first 3
                months to discuss any protocol questions{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Two 30-minute 1-1 calls with our health coach who specializes in
                nutrition, lifestyle changes, detox therapies and herx reactions{" "}
              </Typography>{" "}
            </Box>

            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists who operate INDEPENDENT of governments and pharmaceutical company influenc
              </Typography>{" "}
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
Optional oats test consulting:-
<br></br>

Consultation- $250
<br></br>
OAT Testing- $300
<br></br>
{/* <br></br> */}
*OAT testing price varies based on location.
<br></br>

*The price of the consultation will be put towards the premium package if you move forward
</Typography>{" "}
            </Box>
            {/* <Typography
              align="center"
              fontSize={20}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              Consultation- $250
<br></br>
<br></br>

OAT Testing- $300
<br></br>
<br></br>

Required before proceeding with the Premium Package; *OAT testing price varies based on location
<br></br>
<br></br>

The $250 consultation fee will be applied to the Premium Package if you move forward
            </Typography> */}
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '35vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
          <Link href="https://buy.stripe.com/eVa5mRdMUebP33W9AA">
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
            Join Now
          </Button>
          </Link>
        </Paper>
      </Box>
      </Box>      
      </Box>


      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
      <Box sx={{ display: "flex", flexDirection:'column' }}>
      <Box sx={{ }}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "20px",
            borderRadius: "30px",
            margin: "10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",
          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" style = {{marginTop: '50px'}}/>
          <Typography align = 'center' fontSize={35} fontWeight={700}>
            Standard Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €895
          </Typography>
          
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Designed for those who prefer a self-guided approach with support in
            a group setting
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                12 weeks step-by-step plan to recovery
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area (6 months){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists
                who operate INDEPENDENT of governments and pharmaceutical
                company influence
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Typography
              align="center"
              fontSize={22}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              No consultation fee or tests required{" "}
            </Typography>
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '80vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
          <Link href="https://buy.stripe.com/00g7uZ1085Fj0VObIJ">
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
            Join Now
          </Button>
          </Link>
        </Paper>
      </Box>
      <Box sx={{ }}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "20px",
            borderRadius: "30px",
            margin: "10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",
          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" />
          <Typography align = 'center' fontSize={35} fontWeight={700}>
            Premium Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €2,495
          </Typography>
         
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Personalized Plan with 1:1 Support{" "}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                24 weeks step-by-step plan to recovery, personalized based on
                OAT testing{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area for 1 year{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Monthly 60-minute 1:1 calls with Sanjay (2 per month for the
                first 3 months and 1 per month thereafter){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Direct, unlimited access to Sanjay via chat for the first 3
                months to discuss any protocol questions{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Two 30-minute 1-1 calls with our health coach who specializes in
                nutrition, lifestyle changes, detox therapies and herx reactions{" "}
              </Typography>{" "}
            </Box>

            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists who operate INDEPENDENT of governments and pharmaceutical company influenc
              </Typography>{" "}
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
Optional oats test consulting:-
<br></br>

Consultation- $250
<br></br>
OAT Testing- $300
<br></br>
{/* <br></br> */}
*OAT testing price varies based on location.
<br></br>

*The price of the consultation will be put towards the premium package if you move forward
</Typography>{" "}
            </Box>
            {/* <Typography
              align="center"
              fontSize={20}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              Consultation- $250
<br></br>
<br></br>

OAT Testing- $300
<br></br>
<br></br>

Required before proceeding with the Premium Package; *OAT testing price varies based on location
<br></br>
<br></br>

The $250 consultation fee will be applied to the Premium Package if you move forward
            </Typography> */}
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '80vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
          <Link href="https://buy.stripe.com/eVa5mRdMUebP33W9AA">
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
            Join Now
          </Button>
          </Link>
        </Paper>
      </Box>
      </Box>

      
      </Box>


      <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
      <Box sx={{ display: "flex", flexDirection: 'column' }}>
      <Box sx={{ marginTop: '20px'}}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "50px",
            borderRadius: "30px",
            margin: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",

          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" />
          <Typography fontSize={40} fontWeight={700}>
            Standard Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €895
          </Typography>
         
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Designed for those who prefer a self-guided approach with support in
            a group setting
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                12 weeks step-by-step plan to recovery
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area (6 months){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists
                who operate INDEPENDENT of governments and pharmaceutical
                company influence
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Bi-Weekly live Q&A online group calls with Sanjay{" "}
              </Typography>
            </Box>
            <Typography
              align="center"
              fontSize={22}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              No consultation fee or tests required{" "}
            </Typography>
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '80vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
          <Link href="/https://buy.stripe.com/00g7uZ1085Fj0VObIJ">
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
            Join Now
          </Button>
          </Link>
        </Paper>
      </Box>
      <Box sx={{ }}>
        <Paper
          sx={{
            background: "#e6ffe6",
            padding: "50px",
            borderRadius: "30px",
            margin: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "cente",
            alignItems: "center",
          }}
        >
          <Image src={logo.src} height={80} width={80} alt="img" />
          <Typography fontSize={40} fontWeight={700}>
            Premium Package
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            €2,495
          </Typography>
          
          <Typography
            align="center"
            fontSize={22}
            fontWeight={500}
            sx={{ lineHeight: "25px" }}
          >
            Personalized Plan with 1:1 Support{" "}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                display: "flex",
                marginTop: "30px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                24 weeks step-by-step plan to recovery, personalized based on
                OAT testing{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to the Two Paths members area for 1 year{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Monthly 60-minute 1:1 calls with Sanjay (2 per month for the
                first 3 months and 1 per month thereafter){" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Direct, unlimited access to Sanjay via chat for the first 3
                months to discuss any protocol questions{" "}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Two 30-minute 1-1 calls with our health coach who specializes in
                nutrition, lifestyle changes, detox therapies and herx reactions{" "}
              </Typography>{" "}
            </Box>

            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
                Access to our GLOBAL database of doctors and medical specialists who operate INDEPENDENT of governments and pharmaceutical company influence
              </Typography>{" "}
            </Box>
            <Box
              sx={{
                display: "flex",
                marginTop: "10px",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <FiberManualRecordIcon />
              <Typography
                fontSize={18}
                fontWeight={400}
                sx={{ marginLeft: "10px" }}
              >
Optional oats test consulting:-
<br></br>

Consultation- $250
<br></br>
OAT Testing- $300
<br></br>
{/* <br></br> */}
*OAT testing price varies based on location.
<br></br>

*The price of the consultation will be put towards the premium package if you move forward
</Typography>{" "}
            </Box>
            {/* <Typography
              align="center"
              fontSize={20}
              fontWeight={500}
              sx={{ lineHeight: "25px", marginTop: "30px" }}
            >
              Consultation- $250
<br></br>
<br></br>

OAT Testing- $300
<br></br>
<br></br>

Required before proceeding with the Premium Package; *OAT testing price varies based on location
<br></br>
<br></br>

The $250 consultation fee will be applied to the Premium Package if you move forward
            </Typography> */}
          </Box>
          <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          width: '80vw'
        }}
      >
      <Typography fontSize = {24} fontWeight={500} color= "rgb(87, 87, 87)">No of slots available : </Typography>

        <CountUp
          end={2}
          enableScrollSpy={true}
          style={{ fontSize: "24px", fontWeight: 500, color: "red", marginLeft: '10px' }}
        />
      </Box>
          <Link href="https://buy.stripe.com/eVa5mRdMUebP33W9AA">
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
            Join Now
          </Button>
          </Link>
        </Paper>
      </Box>
      </Box>

      
      </Box>
    </Box>
  );
}

export default Pricing;
