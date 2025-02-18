"use client";
import { Grid2, Paper, Typography } from "@mui/material";
import React from "react";
import cyprus from "/public/images/cyprus.webp";
import round1 from "/public/images/round1.webp";
import round2 from "/public/images/round2.webp";
import round3 from "/public/images/round3.png";
import round4 from "/public/images/james.png";

import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

import Image from "next/image";

function SectionSeven() {
  return (
    <Paper
      sx={{
        background: "#e6ffe6",
        display: "flex",
        padding: "30px",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "30px",
        margin: "20px",
      }}
    >
       <Typography  align = 'center' fontSize={40} fontWeight={300} color="rgb(8,51,57)" >
                Meet
              </Typography>
      <Typography
        align="center"
        fontSize="60px"
        fontWeight="700"
        color="rgb(8,51,57)"
        sx = {{marginTop: '-10px'}}
      >
        Our Team
      </Typography>
      <Grid2
        container
        spacing={{ xs: 5, md: 10 }}
        columns={{ xs: 4, sm: 12, md: 12 }}
        sx={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Grid2 size={{ xs: 4, sm: 4, md: 4}}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
          <Paper elevation = {9} sx = {{padding: '30px', borderRadius: '30px', display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center'}}>
          <Image src={round1.src} width={200} height={200} alt = 'image' />
          <Typography  align = 'center' fontSize={26} fontWeight={700} sx = {{marginTop: '20px'}}>
          Keane Varick
          </Typography>
          <Typography  align = 'center' fontSize={20} fontWeight={500} color = 'rgb(57,57,57)'>
          Video Editor
          </Typography>
          </Paper>
          </motion.div>

        </Grid2>

        <Grid2 size={{ xs: 4, sm: 4, md: 4 }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
        <Paper elevation = {9} sx = {{padding: '30px', borderRadius: '30px', display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center'}}>
          <Image src={round3.src} width={200} height={200} alt = 'image' />
          <Typography  align = 'center' fontSize={26} fontWeight={700} sx = {{marginTop: '20px'}}>
          Dezign Studio
          </Typography>
          <Typography align = 'center' fontSize={20} fontWeight={500} color = 'rgb(57,57,57)'>
          Website Design and Development
          </Typography>
          </Paper>    
          </motion.div>

              </Grid2>
        <Grid2 size={{ xs: 4, sm: 4, md: 4 }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
        <Paper elevation = {9} sx = {{padding: '30px', borderRadius: '30px', display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center'}}>
          <Image src={round2.src} width={200} height={200} alt = 'image' />
          <Typography  align = 'center' fontSize={26} fontWeight={700} sx = {{marginTop: '20px'}}>
          Eric
          </Typography>
          <Typography  align = 'center' fontSize={20} fontWeight={500} color = 'rgb(57,57,57)'>
          Head of Research

          </Typography>
          </Paper>
          </motion.div>
                  </Grid2>
      </Grid2>
      <Grid2 size={{ xs: 4, sm: 4, md: 4 }}>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
        <Paper elevation = {9} sx = {{padding: '30px', borderRadius: '30px', display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center', marginTop: '30px'}}>
          <Image src={round4.src} width={200} height={200} alt = 'image' />
          <Typography  align = 'center' fontSize={26} fontWeight={700} sx = {{marginTop: '20px'}}>
          James
          </Typography>
          <Typography  align = 'center' fontSize={20} fontWeight={500} color = 'rgb(57,57,57)'>
          Head of Education

          </Typography>
          </Paper>
          </motion.div>
                  </Grid2>
    </Paper>
  );
}

export default SectionSeven;
