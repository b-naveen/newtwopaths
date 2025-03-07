"use client"
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { Box, Button, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import greenBack from "/public/images/problems/green.png"
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';

function SectionEleven() {
  return (
    <Box sx ={{marginTop: '50px'}}>
          <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box sx={{ display: "flex", justifyContent: "center"}}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          backgroundImage: `url(${greenBack.src})`,
          width: "95vw",
          padding: "50px",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
       
        <Typography align='center' fontSize='50px' fontWeight={700} color='white' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '0px' }}>
        
          The Recovery Program
        </Typography>
        <Box sx={{ display: "flex" }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: -100 },
                  }}
                >
                    <Typography fontSize='30px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
        
        Here is what we do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              width: "35vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              marginRight: '50px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We help you recover by showing you the EXACT cause of your symptoms.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Teach you how to FIX your symptoms for good.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Build you a personalized plan to make sure you CONTINUE IMPROVING 
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Help you AVOID RELAPSES and setbacks so that years later you don&apos;t end up with mysterious symptoms again
              </Typography>
            </Box>
           
          </Paper>
          </motion.div>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: 100 },
                  }}
                >
                    <Typography fontSize='30px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
        
        Here is what we do not do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              width: "35vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              marginTop: '0px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "0px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t prescribe you more medicine
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t give you a magic solution that makes this go away in 3 days
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
               We don&apos;t tell you it&apos;s all in your head
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t tell you you&apos;ll have to deal with this for the rest of your life
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We dont tell you this will all be resolved by Brain Retraining 
              </Typography>
            </Box>
          
          </Paper>
          </motion.div>
        </Box>
      </Paper>
      
    </Box>
    
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

    <Box sx={{ display: "flex", justifyContent: "center"}}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          backgroundImage: `url(${greenBack.src})`,
          width: "95vw",
          padding: "30px",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
       
        <Typography align='center' fontSize='40px' fontWeight={700} color='white' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '0px' }}>
        
          The Recovery Program
        </Typography>
        <Box sx={{ display: "flex", flexDirection: 'column' }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: -100 },
                  }}
                >
                    <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
        
        Here is what we do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We help you recover by showing you the EXACT cause of your symptoms.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Teach you how to FIX your symptoms for good.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Build you a personalized plan to make sure you CONTINUE IMPROVING 
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Help you AVOID RELAPSES and setbacks so that years later you don&apos;t end up with mysterious symptoms again
              </Typography>
            </Box>
           
          </Paper>
          </motion.div>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: 100 },
                  }}
                >
                    <Typography align = 'center' fontSize='30px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', marginTop: '30px' }}>
        
        Here is what we do not do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              marginTop: '0px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "0px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t prescribe you more medicine
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t give you a magic solution that makes this go away in 3 days
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
               We don&apos;t tell you it&apos;s all in your head
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t tell you you&apos;ll have to deal with this for the rest of your life
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We dont tell you this will all be resolved by Brain Retraining 
              </Typography>
            </Box>
          
          </Paper>
          </motion.div>
        </Box>
      </Paper>
      
    </Box>
</Box>

<Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

<Box sx={{ display: "flex", justifyContent: "center"}}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          backgroundImage: `url(${greenBack.src})`,
          width: "95vw",
          padding: "50px",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
       
        <Typography align='center' fontSize='50px' fontWeight={700} color='white' sx={{ paddingBottom: '30px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent', paddingTop: '0px' }}>
        
          The Recovery Program
        </Typography>
        <Box sx={{ display: "flex" }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: -100 },
                  }}
                >
                    <Typography fontSize='26px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
        
        Here is what we do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              width: "40vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              marginRight: '50px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We help you recover by showing you the EXACT cause of your symptoms.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Teach you how to FIX your symptoms for good.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Build you a personalized plan to make sure you CONTINUE IMPROVING 
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "green",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                Help you AVOID RELAPSES and setbacks so that years later you don&apos;t end up with mysterious symptoms again
              </Typography>
            </Box>
           
          </Paper>
          </motion.div>
          <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: 100 },
                  }}
                >
                    <Typography fontSize='26px' fontWeight={700} color='white' sx={{marginBottom: '10px', background: 'green', WebkitBackgroundClip: 'text', WebkitTextStroke: '4px transparent' }}>
        
        Here is what we do not do
      </Typography>
          <Paper
          elevation = {9}
            sx={{
              width: "40vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '10px',
              padding: '20px',
              marginTop: '0px',
              background: 'linear-gradient(250deg, rgba(0,41,36,1) 4%, rgba(0,71,63,1) 100%)'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "0px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t prescribe you more medicine
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t give you a magic solution that makes this go away in 3 days
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
               We don&apos;t tell you it&apos;s all in your head
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We don&apos;t tell you you&apos;ll have to deal with this for the rest of your life
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <CancelOutlinedIcon
                style={{
                  color: "red",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="white"
              >
                We dont tell you this will all be resolved by Brain Retraining 
              </Typography>
            </Box>
          
          </Paper>
          </motion.div>
        </Box>
      </Paper>
      
    </Box>
</Box>
    </Box>
  );
}

export default SectionEleven;
