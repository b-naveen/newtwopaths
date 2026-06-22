import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import localFont from "next/font/local";
import Image from "next/image";
import recover1 from "/public/images/recover2.png";
import sanjay2 from '/public/images/sanjay2.png';
import recover2 from "/public/images/vibe1.jpg";
import recover3 from "/public/images/vibe2.jpg";

import Link from "next/link";
import styles from '../../components/navBar.module.css';

export default function SectionOne() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

      <Paper
        sx={{
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "2vh",
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
       
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '30px'}}>
            
            <Typography align = 'center' fontSize="42px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px', width: '80vw'}}>
            How I Went From Suffering From A Host Of Crazy Symptoms Including Visual Snow, DPDR, Tinnitus, and Panic Attacks To Travelling, Spending Time With Loved Ones and Exercising In Just 10 Months After Implementing A Transformational Healing Program          
            </Typography>
            <Typography fontSize="36px" fontWeight="700" color="rgb(8,51,57)">
            And now we are helping many people do the same.           
             </Typography>
                <Typography align='center' fontSize='30px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent', paddingTop: '10px' }}>
            For Individuals With Chronic, Unexplained Symptoms Who Are Serious About Regaining Their Energy & Reclaiming Their lives
            </Typography>
             <Typography fontSize="20px" fontWeight="700" color="rgb(8,51,57)">
             Visual Snow Syndrome | HPPD | Lyme Disease | DPDR | Mold Toxicity | Chronic Fatigue Syndrome | Autoimmune Disorders           
             </Typography>
             {/* <Box sx = {{marginTop: '20px'}}>
              <Paper elevation={5} sx = {{padding: '10px'}}>
             <iframe
            src={"https://www.youtube.com/embed/rflUXLLOm6w"}
            allowFullscreen
            width="1120px"
            height="600px"
            allow="autoplay"
          />
          </Paper>
          </Box> */}
            <Link href = '/questionnaire'>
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
              We will build your personal roadmap to thriving health using our proven recovery system (10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Box>
        
          
      </Paper>
      </Box>


      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
      <Box sx = {{display: 'flex', justifyContent: 'center'}}>
      <Paper
        sx={{
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "2vh",
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
       
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px'}}>
            {/* <Typography align="center" fontSize="20px" fontWeight="500" color="rgb(8,51,57)" sx = {{width: '95vw'}}>
            For individuals with Chronic, Unexplained Symptoms who are serious about regaining their energy & Reclaiming their lives
            </Typography> */}
            <Typography align = 'center' fontSize="26px" fontWeight="700" color="rgb(8,51,57)" sx = {{paddingBottom: '20px', width: '95vw', lineHeight: '30px'}}>
            How I Went From Suffering From A Host Of Crazy Symptoms Including Visual Snow, DPDR, Tinnitus, and Panic Attacks To Travelling, Spending Time With Loved Ones and Exercising In Just 10 Months After Implementing A Transformational Healing Program          
            </Typography>
            <Typography align = 'center' fontSize="22px" fontWeight="700" color="rgb(8,51,57)" sx = {{paddingBottom: '20px'}}>
            And now we are helping many people do the same           
             </Typography>
             <Typography align='center' fontSize='24px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '20px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent', paddingTop: '10px' }}>
            For Individuals With Chronic, Unexplained Symptoms Who Are Serious About Regaining Their Energy & Reclaiming Their lives
            </Typography>
             <Typography align = 'justify' fontSize="16px" fontWeight="700" color="rgb(8,51,57)">
             Visual Snow Syndrome | HPPD | Lyme Disease | DPDR | Mold Toxicity | Chronic Fatigue Syndrome | Autoimmune Disorders           
             </Typography>
             {/* <Box sx = {{marginTop: '20px'}}>
              <Paper elevation={5} sx = {{padding: '10px'}}>
             <iframe
            src={"https://www.youtube.com/embed/rflUXLLOm6w"}
            allowFullscreen
            width="340px"
            height="190px"
            allow="autoplay"
          />
          </Paper>
          </Box> */}
            <Link href = '/questionnaire'>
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
                height: "180px",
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
              We will build your personal roadmap to thriving health using our proven recovery system (10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Box>
        
          
      </Paper>
    </Box>
  </Box>


    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          width: "97vw",
          borderRadius: "30px",
          background: "#e6ffe6",
          marginTop: "2vh",
        }}
      >
        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
       
            <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '10px'}}>
            
            <Typography align = 'center' fontSize="42px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', paddingBottom: '20px', width: '90vw'}}>
            How I Went From Suffering From A Host Of Crazy Symptoms Including Visual Snow, DPDR, Tinnitus, and Panic Attacks To Travelling, Spending Time With Loved Ones and Exercising In Just 10 Months After Implementing A Transformational Healing Program          
            </Typography>
            <Typography align = 'center' fontSize="36px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px'}}>
            And now we are helping many people do the same          
             </Typography>
             <Typography align='center' fontSize='30px' fontWeight={700} color='rgb(8,51,57)' sx={{ paddingBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '2px transparent', paddingTop: '10px' }}>
            For Individuals With Chronic, Unexplained Symptoms Who Are Serious About Regaining Their Energy & Reclaiming Their lives
            </Typography>
             <Typography fontSize="22px" fontWeight="700" color="rgb(8,51,57)" sx = {{width: '90vw'}}>
             Visual Snow Syndrome | HPPD | Lyme Disease | DPDR | Mold Toxicity | Chronic Fatigue Syndrome | Autoimmune Disorders           
             </Typography>
             {/* <Box sx = {{marginTop: '20px'}}>
              <Paper elevation={5} sx = {{padding: '10px'}}>
             <iframe
            src={"https://www.youtube.com/embed/rflUXLLOm6w"}
            allowFullscreen
            width="750px"
            height="400px"
            allow="autoplay"
          />
          </Paper>
          </Box> */}
            <Link href = '/questionnaire'>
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
              We will build your personal roadmap to thriving health using our proven recovery system (10 spots/month)
              </Typography>
            </Button>
            </Link>
            </Box>
        
          
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}




