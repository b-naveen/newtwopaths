"use client";
import { Box, IconButton, Paper, Typography } from "@mui/material";
import React, { useState } from "react";
import testi1 from "/public/images/testi1.jpg";
import testi2 from "/public/images/testi2.jpg";
import testi3 from "/public/images/testi3.jpg";
import testi4 from "/public/images/testi4.jpg";
import testi5 from "/public/images/testi5.jpg";
import testi6 from "/public/images/dana.jpg";
import testi7 from "/public/images/testi7.jpg";
import testi8 from "/public/images/testi8.jpg";

import Image from "next/image";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

const video1 = "https://www.youtube.com/embed/8zuDYiZuwA4";
const video2 = "https://www.youtube.com/embed/UKiIClxasvc";
const video3 = "https://www.youtube.com/embed/9HneQvoPMxQ"
const video4 = "https://www.youtube.com/embed/Ub2NlP6f_nE"
const video5 = "https://www.youtube.com/embed/RyVf18ssHAU"
const video6 = "https://www.youtube.com/embed/MsO3OFTsYR8"
const video7 = "https://www.youtube.com/embed/z17RJPvvMYM?si=sbMOVzWXTQkc5AeM"
const video8 = "https://www.youtube.com/embed/yK2_4euGbCQ?si=-o-reLqebk8x5GB4"



function SectionTwo() {
  const [video, setVideo] = useState(
    "https://www.youtube.com/embed/8zuDYiZuwA4"
  );

  const changeVideo = (videosrc) => {
    setVideo(videosrc);
    console.log(videosrc);
  };
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        // height: "120vh",
      }}
    >
      <Typography
        fontSize="40px"
        fontWeight="700"
        color="rgb(8,51,57)"
        sx={{ lineHeight: "50px", paddingBottom: "20px", paddingTop: "50px" }}
      >
        Client Success Stories
      </Typography>
      <Typography
        fontSize="18px"
        align="center"
        color="rgb(87,87,87)"
        sx={{ width: "80vw", marginBottom: "50px" }}
      >
        Usually, people come to us for help with conditions that have become
        progressively worse after other solutions have failed them. Many of them
        have spent thousands of dollars trying to heal. Naturopaths, gut healing
        products, expensive supplements, intrusive and unenjoyable diets, or
        hair testing analysis all failed to help them. They come to us cynical,
        frustrated, and merely weary at their pain. All they want is to have
        their life back.
      </Typography>
      
      {/* <Typography fontSize="20px" fontWeight="400" color="rgb(87,87,87)" sx = {{marginBottom:'50px'}}>
        Find out how Humanli has helped countless individuals regain control of
        their life.{" "}
      </Typography> */}
      <Box sx={{ display: "flex", alignItems: 'center' }}>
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
        <Paper elevation = {9} sx={{ borderRadius: "30px", overflow: "hidden" }}>
          <iframe
            src={video}
            allowFullscreen
            width="700px"
            height="410px"
            allow="autoplay"
          />
        </Paper>
        </motion.div>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 1 }}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: 70 },
                  }}
                >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "50px",
          }}
        >
          {/* <Typography>
          Playlist
        </Typography> */}
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi1.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video1)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi2.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video2)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi3.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video3)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi4.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video4)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi5.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video5)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi6.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video6)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            
            
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi8.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video8)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi7.src} height={180} width={200} />
              <IconButton
                onClick={() => changeVideo(video7)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            
            
          </Box>
        </Box>
        </motion.div>
      </Box>
      </Box>
      </Box>

      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        // height: "120vh",
      }}
    >
      <Typography
        fontSize="40px"
        fontWeight="700"
        align = 'center'
        color="rgb(8,51,57)"
        sx={{ lineHeight: "50px", paddingBottom: "0px", paddingTop: "30px" }}
      >
        Client Success Stories
      </Typography>
      <Typography
        fontSize="18px"
        align="center"
        color="rgb(87,87,87)"
        sx={{ padding: '20px', marginBottom: "30px" }}
      >
        Usually, people come to us for help with conditions that have become
        progressively worse after other solutions have failed them. Many of them
        have spent thousands of dollars trying to heal. Naturopaths, gut healing
        products, expensive supplements, intrusive and unenjoyable diets, or
        hair testing analysis all failed to help them. They come to us cynical,
        frustrated, and merely weary at their pain. All they want is to have
        their life back.
      </Typography>
      
      {/* <Typography fontSize="20px" fontWeight="400" color="rgb(87,87,87)" sx = {{marginBottom:'50px'}}>
        Find out how Humanli has helped countless individuals regain control of
        their life.{" "}
      </Typography> */}
      <Box sx={{ display: "flex", flexDirection: 'column' }}>
        <Box>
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
        <Paper elevation = {9} sx={{ borderRadius: "30px", overflow: "hidden", margin: '20px' }}>
          <iframe
            src={video}
            allowFullscreen
            width="320px"
            height="180px"
            allow="autoplay"
          />
        </Paper>
        </motion.div>
        </Box>
        <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 1 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "0px",
          }}
        >
          {/* <Typography>
          Playlist
        </Typography> */}
           <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi1.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video1)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi2.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video2)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi3.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video3)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi4.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video4)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi5.src}height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video5)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi6.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video6)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi8.src}height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video8)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi7.src} height={140} width={140} />
              <IconButton
                onClick={() => changeVideo(video7)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
        </Box>
        </motion.div>
      </Box>
      </Box>
      </Box>

      <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

      <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        // height: "120vh",
      }}
    >
      <Typography
        fontSize="40px"
        fontWeight="700"
        align = 'center'
        color="rgb(8,51,57)"
        sx={{ lineHeight: "50px", paddingBottom: "0px", paddingTop: "30px" }}
      >
        Client Success Stories
      </Typography>
      <Typography
        fontSize="18px"
        align="center"
        color="rgb(87,87,87)"
        sx={{ padding: '20px', marginBottom: "30px" }}
      >
        Usually, people come to us for help with conditions that have become
        progressively worse after other solutions have failed them. Many of them
        have spent thousands of dollars trying to heal. Naturopaths, gut healing
        products, expensive supplements, intrusive and unenjoyable diets, or
        hair testing analysis all failed to help them. They come to us cynical,
        frustrated, and merely weary at their pain. All they want is to have
        their life back.
      </Typography>
      
      {/* <Typography fontSize="20px" fontWeight="400" color="rgb(87,87,87)" sx = {{marginBottom:'50px'}}>
        Find out how Humanli has helped countless individuals regain control of
        their life.{" "}
      </Typography> */}
      <Box sx={{ display: "flex", flexDirection: 'column' }}>
        <Box>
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
        <Paper elevation = {9} sx={{ borderRadius: "30px", overflow: "hidden", margin: '30px' }}>
          <iframe
            src={video}
            allowFullscreen
            width="700px"
            height="350px"
            allow="autoplay"
          />
        </Paper>
        </motion.div>

        </Box>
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
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "0px",
          }}
        >
          {/* <Typography>
          Playlist
        </Typography> */}
           <Box sx={{ display: "flex" }}>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi1.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video1)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi2.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video2)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi3.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video3)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
          <Box sx={{ display: "flex" }}>
            
            
          </Box>
          <Box sx={{ display: "flex" }}>
          <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi4.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video4)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi5.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video5)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi6.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video6)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
          </Box>
            <Box sx={{ display: "flex" }}>
          <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi7.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video7)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
            <Paper
            elevation={9}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px",
                overflow: "hidden",
                margin: "10px",
              }}
            >
              <Image src={testi8.src} height={200} width={200} />
              <IconButton
                onClick={() => changeVideo(video8)}
                aria-label="delete"
                sx={{
                  position: "absolute",
                  color: "black",
                }}
              >
                <PlayArrowIcon
                  style={{ height: "120px", width: "120px", zIndex: "1000" }}
                />
              </IconButton>
            </Paper>
           
          </Box>
        </Box>
        </motion.div>
      </Box>
      </Box>
      </Box>
    </Box>
  );
}

export default SectionTwo;
