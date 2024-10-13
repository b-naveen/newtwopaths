"use client";
import { PropaneSharp } from "@mui/icons-material";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useRef } from "react";

// function Section({ children }) {
//   const controls = useAnimation();
//   const ref = useRef(null)
//   const inView = useInView(ref);
//   useEffect(() => {
//     if (inView) {
//       controls.start("visible");
//     }
//   }, [controls, inView]);
//   return (
//     <motion.div
//       ref={ref}
//       animate={controls}
//       initial={{ y: 20, opacity: 0 }}
//       transition={{ ease: "easeInOut", duration: 0.5 }}
//     >
//       {children}
//     </motion.div>
//   );
// }

function SectionFour() {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref);
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);
  console.log(controls, inView);

  return (
    <Box>
      <Box sx={{ display: { xs: "none", lg: "block", xl: "block" } }}>
        <Box
          sx={{
            // height: "160vh",
            width: "98vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: '50px',
            marginBottom: '100px'
          }}
        >
          <Typography fontSize={60} fontWeight={700} color="rgb(8,51,57)">
            TwoPaths Video Series
          </Typography>
          <Typography
            fontSize={18}
            fontWeight={400}
            color="rgb(8,51,57)"
            align="center"
            sx={{ width: "55vw" }}
          >
            While we structure your treatment, we also offer a range of free
            resources that you can use any time you need them.
          </Typography>
          <Link href = 'https://www.youtube.com/@twopaths'>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "50px",
              color: "white",
              textTransform: "none",
              fontWeight: "300",
              fontSize: "15px",
              // marginRight: "50px",
              backgroundColor: "green",
              paddingLeft: "20px",
              paddingRight: "20px",
              height: "40px",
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
            Visit Our Youtube Channel
          </Button>
          </Link>
          <Grid2 container spacing={2} sx={{ width: "98vw" }}>
            <Grid2
              item
              size={12}
              sx={{
                display: "flex",
                flexDirection: "row",
                // width: '98vw'
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div style={{ paddingTop: "50px" }}>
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
                      borderRadius: "30px",
                      overflow: "hidden",
                      marginRight: "20px",
                      boxShadow: 9,
                    }}
                  >
                    <iframe
                      src="https://www.youtube.com/embed/m_E5ff99YFw?showinfo=0&iv_load_policy=3&controls=0"
                      allowFullscreen
                      width="500px"
                      height="280px"
                      allow="autoplay"
                    />
                  </Box>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5, delay: 0.5 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: "30px",
                      overflow: "hidden",
                      marginRight: "20px",
                      boxShadow: 9,
                      marginTop: "40px",
                    }}
                  >
                    <iframe
                      src="https://www.youtube.com/embed/MYSi6Omd280?showinfo=0&iv_load_policy=3&controls=0"
                      allowFullscreen
                      width="500px"
                      height="280px"
                      allow="autoplay"
                    />
                  </Box>
                </motion.div>
              </div>
              <div style={{ paddingTop: "50px" }}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5, delay: 0.25 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: "30px",
                      overflow: "hidden",
                      marginLeft: "20px",
                      boxShadow: 7,
                    }}
                  >
                    <iframe
                      src="https://www.youtube.com/embed/JR8uNsqNokU?showinfo=0&iv_load_policy=3&controls=0"
                      allowFullscreen
                      width="500px"
                      height="280px"
                      allow="autoplay"
                    />
                  </Box>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5, delay: 0.75 }}
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 100 },
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: "30px",
                      overflow: "hidden",
                      marginLeft: "20px",
                      boxShadow: 9,
                      marginTop: "40px",
                    }}
                  >
                    <iframe
                      src="https://www.youtube.com/embed/cXTVF1iJ3lo?showinfo=0&iv_load_policy=3&controls=0"
                      allowFullscreen
                      width="500px"
                      height="280px"
                      allow="autoplay"
                    />
                  </Box>
                </motion.div>
              </div>
            </Grid2>
          </Grid2>
        </Box>
      </Box>
      <Box sx={{ display: { xs: "block", sm: "none" } }}>
        <Box
          sx={{
            width: "98vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "50px",
            marginBottom: '50px'
          }}
        >
          <Typography
            align="center"
            fontSize={40}
            fontWeight={700}
            color="rgb(8,51,57)"
          >
            TwoPaths Video Series
          </Typography>
          <Typography
            fontSize={18}
            fontWeight={400}
            color="rgb(8,51,57)"
            align="center"
            sx={{ width: "90vw" }}
          >
            While we structure your treatment, we also offer a range of free
            resources that you can use any time you need them.
          </Typography>
          <Link href = 'https://www.youtube.com/@twopaths'>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "50px",
              color: "white",
              textTransform: "none",
              fontWeight: "300",
              fontSize: "15px",
              // marginRight: "50px",
              backgroundColor: "green",
              paddingLeft: "20px",
              paddingRight: "20px",
              height: "40px",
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
            Visit Our Youtube Channel
          </Button>
          </Link>
          <Box
            spacing={2}
            sx={{
              width: "98vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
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
                    borderRadius: "30px",
                    overflow: "hidden",
                    // marginRight: "20px",
                    boxShadow: 9,
                    marginTop:'50px'
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/m_E5ff99YFw?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="350px"
                    height="200px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.25 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 7,
                    marginTop: '20px'
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/JR8uNsqNokU?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="350px"
                    height="200px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.5 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 9,
                    marginTop: "20px",
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/MYSi6Omd280?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="350px"
                    height="200px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
              

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.75 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 9,
                    marginTop: "20px",
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/cXTVF1iJ3lo?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="350px"
                    height="200px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
          </Box>
        </Box>
      </Box>
      <Box
        sx={{ display: { xs: "none", sm: "block", md: "block", lg: "none" } }}
      >
        <Box
          sx={{
            width: "98vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "50px",
            marginBottom: '50px'
          }}
        >
          <Typography
            align="center"
            fontSize={60}
            fontWeight={700}
            color="rgb(8,51,57)"
          >
            TwoPaths Video Series
          </Typography>
          <Typography
            fontSize={18}
            fontWeight={400}
            color="rgb(8,51,57)"
            align="center"
            sx={{ width: "90vw" }}
          >
            While we structure your treatment, we also offer a range of free
            resources that you can use any time you need them.
          </Typography>
          <Link href = 'https://www.youtube.com/@twopaths'>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "50px",
              color: "white",
              textTransform: "none",
              fontWeight: "300",
              fontSize: "15px",
              // marginRight: "50px",
              backgroundColor: "green",
              paddingLeft: "20px",
              paddingRight: "20px",
              height: "40px",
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
            Visit Our Youtube Channel
          </Button>
          </Link>
          <Box
            spacing={2}
            sx={{
              width: "98vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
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
                    borderRadius: "30px",
                    overflow: "hidden",
                    // marginRight: "20px",
                    boxShadow: 9,
                    marginTop:'50px'
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/m_E5ff99YFw?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="500px"
                    height="280px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.25 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 7,
                    marginTop: '20px'
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/JR8uNsqNokU?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="500px"
                    height="280px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.5 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 9,
                    marginTop: "20px",
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/MYSi6Omd280?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="500px"
                    height="280px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
              

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ease: "easeInOut", duration: 0.5, delay: 0.75 }}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 100 },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    boxShadow: 9,
                    marginTop: "20px",
                  }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/cXTVF1iJ3lo?showinfo=0&iv_load_policy=3&controls=0"
                    allowFullscreen
                    width="500px"
                    height="280px"
                    allow="autoplay"
                  />
                </Box>
              </motion.div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SectionFour;
