"use client"
import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import Link from "next/link";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

function SectionFive() {
  return (
    <Box>
          <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box sx={{ display: "flex", justifyContent: "center"}}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          background: "#e6ffe6",
          width: "95vw",
          padding: "50px",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
          Our Recovery Plan
        </Typography>
        <Typography
          fontSize="55px"
          fontWeight="700"
          color="rgb(8,51,57)"
          sx={{ lineHeight: "50px", paddingBottom: "20px" }}
        >
          Individualised Health
        </Typography>
        <Typography
          fontSize={20}
          fontWeight={400}
          align="left"
          sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
        >
          Health is an individual journey, therefore our services are entirely
          personalised and include any combination of the following:{" "}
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
          <Paper
          elevation = {9}
            sx={{
              width: "35vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '30px',
              padding: '20px',
              marginTop: '30px',
              marginRight: '50px'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Mobility Improvement
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Improvement of memory, concentration and attention.
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Feel happy and grateful for a second chance
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Feel younger and have a greater sense of optimal health
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Regulate blood pressure and cholesterol
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Clears your system of toxins and parasites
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
          <Paper
          elevation = {9}
            sx={{
              width: "35vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              borderRadius: '30px',
              padding: '20px',
              marginTop: '30px'
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Regain your health so you can go back to work
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Nervous system regulation
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Reduce muscle spasticity and tightness
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Feel energized
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Get rid of mental fog and have mental clarity
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
            >
              <TaskAltIcon
                style={{
                  color: "rgb(8,51,57)",
                  fontSize: "30",
                  marginRight: "10px",
                }}
              />
              <Typography
                fontSize="18px"
                fontWeight="300"
                color="rgb(87, 87, 87)"
              >
                Reduce pain and inflammation
              </Typography>
            </Box>
          </Paper>
          </motion.div>
        </Box>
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
      </Paper>
      
    </Box>
    
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

<Box sx={{ display: "flex", justifyContent: "center"}}>
  <Paper
    elevation={0}
    sx={{
      borderRadius: "30px",
      background: "#e6ffe6",
      width: "95vw",
      padding: "20px",
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      flexDirection: "column",
      marginTop: '30px'
    }}
  >
    <Typography align = 'center' fontSize="30px" fontWeight="300" color="rgb(8,51,57)">
      Our Recovery Plan
    </Typography>
    <Typography
      fontSize="40px"
      fontWeight="700"
      align = 'center'
      color="rgb(8,51,57)"
      sx={{ lineHeight: "50px", paddingBottom: "0px" }}
    >
      Individualised Health
    </Typography>
    <Typography

      fontSize={20}
      fontWeight={400}
      align="center"
      sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
    >
      Health is an individual journey, therefore our services are entirely
      personalised and include any combination of the following:{" "}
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
      <Paper
      elevation = {9}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          borderRadius: '30px',
          padding: '20px',
          marginTop: '30px',
          // marginRight: '50px'
        }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Mobility Improvement
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Improvement of memory, concentration and attention.
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel happy and grateful for a second chance
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel younger and have a greater sense of optimal health
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Regulate blood pressure and cholesterol
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Clears your system of toxins and parasites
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
      <Paper
      elevation = {9}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          borderRadius: '30px',
          padding: '20px',
          marginTop: '20px'
        }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Regain your health so you can go back to work
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Nervous system regulation
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Reduce muscle spasticity and tightness
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel energized
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Get rid of mental fog and have mental clarity
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Reduce pain and inflammation
          </Typography>
        </Box>
      </Paper>
      </motion.div>
    </Box>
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
                // marginRight: "50px",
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
              We will build your personal roadmap to thriving health using our proven recovery system(10 spots/month)
              </Typography>
            </Button>
            </Link>
  </Paper>
</Box>
</Box>

<Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

<Box sx={{ display: "flex", justifyContent: "center", marginTop: '50px'}}>
  <Paper
    elevation={0}
    sx={{
      borderRadius: "30px",
      background: "#e6ffe6",
      width: "95vw",
      padding: "50px",
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
      Our Recovery Plan
    </Typography>
    <Typography
      fontSize="55px"
      fontWeight="700"
      color="rgb(8,51,57)"
      sx={{ lineHeight: "50px", paddingBottom: "20px" }}
    >
      Individualised Health
    </Typography>
    <Typography
      fontSize={20}
      fontWeight={400}
      align="center"
      sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
    >
      Health is an individual journey, therefore our services are entirely
      personalised and include any combination of the following:{" "}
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
      <Paper
      elevation = {9}
        sx={{
          width: "45vw",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          borderRadius: '30px',
          padding: '20px',
          marginTop: '30px',
          marginRight: '10px'
        }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Mobility Improvement
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Improvement of memory, concentration and attention.
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel happy and grateful for a second chance
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel younger and have a greater sense of optimal health
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Regulate blood pressure and cholesterol
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Clears your system of toxins and parasites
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
      <Paper
      elevation = {9}
        sx={{
          width: "45vw",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          borderRadius: '30px',
          padding: '20px',
          marginTop: '30px'
        }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Regain your health so you can go back to work
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Nervous system regulation
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Reduce muscle spasticity and tightness
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Feel energized
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Get rid of mental fog and have mental clarity
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <TaskAltIcon
            style={{
              color: "rgb(8,51,57)",
              fontSize: "30",
              marginRight: "10px",
            }}
          />
          <Typography
            fontSize="18px"
            fontWeight="300"
            color="rgb(87, 87, 87)"
          >
            Reduce pain and inflammation
          </Typography>
        </Box>
      </Paper>
      </motion.div>
    </Box>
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
  </Paper>
</Box>
</Box>
    </Box>
  );
}

export default SectionFive;
