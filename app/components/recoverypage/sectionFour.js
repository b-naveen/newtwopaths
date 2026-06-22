"use client"
import { Box, Paper, Typography } from "@mui/material";
import React from "react";
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

function SectionFour() {
  return (
    <Box>
          <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
          <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "120vh",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          background: "#e6ffe6",
          width: "95vw",
          padding: "50px",
          display: 'flex'
        }}
      >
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
        <Paper elevation = {9} sx = {{width:'50vw', padding: '20px', borderRadius: '30px', marginRight: '30px'}}>
        <Typography
          fontSize={28}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px" }}
        >
          Achieving good health should not be complicated! Why this approach is
          so effective.
        </Typography>
        <Typography
          align="center"
          fontSize={18}
          fontWeight={300}
          color="rgb(87, 87, 87)"
        >
          You will be addressing the causes of your symptoms: infections,
          nutritional deficiencies and toxicity. The more effectively you do
          this, the quicker you recover. In addition to helping you stop chronic
          diseases and live life to the fullest, the Two Path health plan is a
          legacy of wisdom to pass along to your children and grandchildren,
          helping to break the vicious cycle of chronic disease in your family.
          <br></br>
          <br></br>
          This is the ONLY system available that addresses BOTH Nervous system
          disregulation AND functional medicine principles to offer a COMPLETE
          solution! This is the SURVIVAL kit we need in today’s chaotic world.
          YOUR HEALTH IS BY FAR YOUR GREATEST ASSET!
          <br></br>
          <br></br>
          What If You Could Live A Life Of great Health. If That’s Something You
          Want…I Will PERSONALLY Work With You On Your Recovery To Help You
          Finally Get Unstuck On Your Journey!”
        </Typography>
        </Paper>
        </motion.div>
        <Box sx = {{width:'50vw'}}>
        <Typography
          fontSize={28}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px", paddingTop: '20px' }}
        >
          “Your Body’s ability to heal is greater than anyone has permitted you
          to believe.”{" "}
        </Typography>
        <Typography align = 'center' fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        Healthcare systems are crumbling around the world.
<br></br>
<br></br>

Doctors are trained to manage symptoms, not uncover root causes..
<br></br>
<br></br>

Western medicine DOES NOT address root causes of disease, but only chases symptoms.
<br></br>
<br></br>

The pharmaceutical industry does not create cures, only customers.
<br></br>
<br></br>

Well, enough is enough! It’s time to take healing back into your own hands. I’ve got great news! You’ve come to the right place!
        </Typography>
        </Box>
      </Paper>
     
    </Box>
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: '30px'
      }}
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          background: "#e6ffe6",
          width: "95vw",
          padding: "20px",
          display: 'flex',
          flexDirection: 'column'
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
        <Paper elevation = {9} sx = {{padding: '20px', borderRadius: '30px'}}>
        <Typography
          fontSize={24}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px" }}
        >
          Achieving good health should not be complicated! Why this approach is
          so effective.
        </Typography>
        <Typography
          align="center"
          fontSize={18}
          fontWeight={300}
          color="rgb(87, 87, 87)"
        >
          You will be addressing the causes of your symptoms: infections,
          nutritional deficiencies and toxicity. The more effectively you do
          this, the quicker you recover. In addition to helping you stop chronic
          diseases and live life to the fullest, the Two Path health plan is a
          legacy of wisdom to pass along to your children and grandchildren,
          helping to break the vicious cycle of chronic disease in your family.
          <br></br>
          <br></br>
          This is the ONLY system available that addresses BOTH Nervous system
          disregulation AND functional medicine principles to offer a COMPLETE
          solution! This is the SURVIVAL kit we need in today’s chaotic world.
          YOUR HEALTH IS BY FAR YOUR GREATEST ASSET!
          <br></br>
          <br></br>
          What If You Could Live A Life Of great Health. If That’s Something You
          Want…I Will PERSONALLY Work With You On Your Recovery To Help You
          Finally Get Unstuck On Your Journey!”
        </Typography>
        </Paper>
        </motion.div>
        <Box sx = {{padding: '10px'}}>
        <Typography
          fontSize={24}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px", paddingTop: '20px' }}
        >
          “Your Body’s ability to heal is greater than anyone has permitted you
          to believe.”{" "}
        </Typography>
        <Typography align = 'center' fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        Healthcare systems are crumbling around the world.
<br></br>
<br></br>

Doctors are trained to manage symptoms, not uncover root causes..
<br></br>
<br></br>

Western medicine DOES NOT address root causes of disease, but only chases symptoms.
<br></br>
<br></br>

The pharmaceutical industry does not create cures, only customers.
<br></br>
<br></br>

Well, enough is enough! It’s time to take healing back into your own hands. I’ve got great news! You’ve come to the right place!
        </Typography>
        </Box>
      </Paper>
    </Box>
    </Box>

    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: '30px'
      }}
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          background: "#e6ffe6",
          width: "95vw",
          padding: "20px",
          display: 'flex',
          flexDirection: 'column'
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
        <Paper elevation = {9} sx = {{padding: '20px', borderRadius: '30px'}}>
        <Typography
          fontSize={24}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px" }}
        >
          Achieving good health should not be complicated! Why this approach is
          so effective.
        </Typography>
        <Typography
          align="center"
          fontSize={18}
          fontWeight={300}
          color="rgb(87, 87, 87)"
        >
          You will be addressing the causes of your symptoms: infections,
          nutritional deficiencies and toxicity. The more effectively you do
          this, the quicker you recover. In addition to helping you stop chronic
          diseases and live life to the fullest, the Two Path health plan is a
          legacy of wisdom to pass along to your children and grandchildren,
          helping to break the vicious cycle of chronic disease in your family.
          <br></br>
          <br></br>
          This is the ONLY system available that addresses BOTH Nervous system
          disregulation AND functional medicine principles to offer a COMPLETE
          solution! This is the SURVIVAL kit we need in today’s chaotic world.
          YOUR HEALTH IS BY FAR YOUR GREATEST ASSET!
          <br></br>
          <br></br>
          What If You Could Live A Life Of great Health. If That’s Something You
          Want…I Will PERSONALLY Work With You On Your Recovery To Help You
          Finally Get Unstuck On Your Journey!”
        </Typography>
        </Paper>
        </motion.div>
        <Box sx = {{padding: '10px'}}>
        <Typography
          fontSize={24}
          fontWeight={700}
          align="center"
          sx={{ paddingBottom: "20px", paddingTop: '20px' }}
        >
          “Your Body’s ability to heal is greater than anyone has permitted you
          to believe.”{" "}
        </Typography>
        <Typography align = 'center' fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        Healthcare systems are crumbling around the world.
<br></br>
<br></br>

Doctors are trained to manage symptoms, not uncover root causes..
<br></br>
<br></br>

Western medicine DOES NOT address root causes of disease, but only chases symptoms.
<br></br>
<br></br>

The pharmaceutical industry does not create cures, only customers.
<br></br>
<br></br>

Well, enough is enough! It’s time to take healing back into your own hands. I’ve got great news! You’ve come to the right place!
        </Typography>
        </Box>
      </Paper>
    </Box>
    </Box>
    </Box>
  );
}

export default SectionFour;
