"use client";
import { PropaneSharp } from "@mui/icons-material";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";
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
    <Box
      sx={{
        height: "160vh",
        width: "98vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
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
        Our Two Life Paths Recovery plan- the easiest, fastest and affordable
        way to end chronic disease symptoms and get your health and life back on
        track.{" "}
      </Typography>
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
        {/* <Grid2 item size={5} sx = {{overflow: 'hidden', paddingBottom: '10px'}}>
        <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ ease: "easeInOut", duration: 0.25, delay: 0.25 }}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 100 },
              }}
            >
          <Paper
            sx={{
              padding: "30px",
              borderRadius: "30px",
              background: "#e6ffe6",
              marginTop: "50px",
              width: "40vw",
              height: "65vh",
              display: 'flex',
              flexDirection: 'column',
              alignItems: "center",
              justifyContent: 'center',
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ ease: "easeInOut", duration: 0.25, delay: 0.5 }}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 100 },
              }}
            >
            <Typography
              fontSize={40}
              fontWeight={400}
              align="center"
              sx={{ color: "rgb(8,51,57)", paddingBottom: "20px" }}
            >
              What are the videos about?
            </Typography>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ ease: "easeInOut", duration: 0.25, delay: 0.75 }}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 100 },
              }}
            >
            <Typography
              fontSize={18}
              fontWeight={400}
              align="center"
              sx={{ color: "rgb(87, 87, 87)" }}
            >
              A channel dedicated to recovery of Chronic illness from Dr Jay
              Bawa ( functional medicine practitioner )<br></br>
              Conditions addressed include visual snow - tinnitus - dpdr -
              anxiety - panic attacks - Lyme disease - mold toxicity - CFS - ME
              - autoimmune<br></br>
              Nervous system Regulation - Brain Retraining - Detox methods -
              Vegus nerve - Somatics - functional medicine<br></br>
              Two Paths Healing protocol paves a path to healing and
              transformation.
            </Typography>
            </motion.div>
          </Paper>
          </motion.div>
        </Grid2> */}
      </Grid2>
    </Box>
  );
}

export default SectionFour;
