"use client"
import { Box, Paper, Typography } from "@mui/material";
import React from "react";
import VpnLockIcon from "@mui/icons-material/VpnLock";
import PsychologyAltIcon from '@mui/icons-material/PsychologyAlt'; 
import { useScroll, useTransform, motion, useAnimation } from "framer-motion";

function SectionThree() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <Box sx={{ height: "150vh", width: "98vw", display: 'flex', paddingTop: '50px' }}>
      <Box
        sx={{
          width: "50vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          paddingLeft: "110px",
          paddingRight: "10px",
        }}
      >
        <Paper elevation={0} sx = {{borderRadius: '30px', padding: '00px', borderColor: 'white'}}>
        <VpnLockIcon
          style={{
            color: "rgb(8,51,57)",
            fontSize: "50",
            marginRight: "10px",
            marginBottom: "20px",
          }}
        />
        <Typography
          fontSize={22}
          fontWeight={700}
          color="rgb(8,51,57)"
          sx={{ marginBottom: "20px" }}
        >
          The Reality of Western Medicine.
        </Typography>
        <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
          When former airline pilot Tony Royle came to see his cardiologist to
          seek reassurance that it was OK to participate in an Ironman event,
          having stopped all his medications 18 months after suffering a heart
          attack, the cardiologist was initially a little alarmed. But after
          talking to him, he realised that tonny had made an informed decision
          to stop the medication after suffering side effects, and instead had
          opted for a diet and lifestyle approach to manage his heart disease.
          <br></br>
          <br></br>
          His case is a great example of how evidence-based-medicine should be
          practised. This is the integration of clinical expertise, the best
          available evidence and – most importantly – taking patients’
          preferences and values into consideration. But our healthcare system
          has failed to keep to this gold standard of clinical practice for the
          most important goal of improving patient health outcomes.
          <br></br>
          <br></br>
          The consequences have been devastating. Modern medicine, through over
          prescription, represents a major threat to public health. Peter
          Gøtzsche, co–founder of the reputed Cochrane Collaboration, estimates
          that prescribed medication is the third most common cause of death
          globally after heart disease and cancer. In the UK, use of
          prescription drugs is at an all-time high, with almost half of adults
          on atleast one drug and a quarter on at least three – an increase of
          47% in the past decade. It’s instructive to note that life expectancy
          in UK is stalled since 2010, the slowdown being one of the most
          significant in the world’s leading economies.
        </Typography>
        </Paper>
      </Box>
      <Box sx={{ width: "50vw", paddingRight: '90px' }}>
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
        <Paper elevation={9} sx = {{borderRadius: '30px', padding: '30px', marginTop: '-30px'}}>
        <PsychologyAltIcon
          style={{
            color: "rgb(8,51,57)",
            fontSize: "50",
            marginRight: "10px",
            marginBottom: "20px",
          }}
        />
        <Typography
          fontSize={22}
          fontWeight={700}
          color="rgb(8,51,57)"
          sx={{ marginBottom: "20px" }}
        >
          Why TwoPaths?
        </Typography>
          <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
            My name is Dr. Sanjay Bawa and I’m a Certified Function Medicine
            Practitioner (Psychoneuroimmunology PNI).at Medinstitute in Cyprus.
            I have studied under the worlds top parasitologist and have a unique
            handle on the root causes of Dis-ease that many don’t. I have a
            passion to help people recover from chronic diseases, get their
            health and life back, and feel happy again.
            <br></br>
            <br></br>
             First let me assure you,
            I truly understand what you are going through. I know the pain and
            emotional distress of a disabling chronic disease. I’ve experienced
            the horrible side effects of certain allopathic drugs which can also
            cause death and spent nearly a hundred thousand dollars wasting time
            and effort on appointments tests and procedures . I’ve felt the
            frustration of having my health controlled by a system that wasn’t
            even sure about which disease I’m suffering from. I’ve invested
            years of research, plenty of trial and error, and many thousands of
            dollars to prove there really IS a better way!
          </Typography>
          <Typography
          fontSize={22}
          fontWeight={700}
          color="rgb(8,51,57)"
          sx={{ marginBottom: "10px", marginTop: '10px' }}
        >
          Whats My Secret?
        </Typography>
        <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        Our Two Life Paths Recovery plan- the easiest, fastest and affordable way to end chronic disease symptoms and get your health and life back on track.

My plan will show you how. And the best part is, it’s easily accessible from the comfort of your home—with plenty of support so you’ll know you’re doing the right things to achieve best results. This will save you years of frustration and thousands of dollars.
        </Typography>
        </Paper>
        </motion.div>
      </Box>
      </Box>
      </Box>

      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

<Box sx={{display: 'flex', paddingTop: '50px', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '10px' }}>
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
     
    }}
  >
    <Paper elevation={0} sx = {{borderRadius: '30px', padding: '30px', borderColor: 'white', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <VpnLockIcon
      style={{
        color: "rgb(8,51,57)",
        fontSize: "50",
        marginRight: "10px",
        marginBottom: "20px",
      }}
    />
    <Typography
      fontSize={22}
      fontWeight={700}
      align = 'center'
      color="rgb(8,51,57)"
      sx={{ marginBottom: "20px" }}
    >
      The Reality of Western Medicine.
    </Typography>
    <Typography align = 'center' fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
      When former airline pilot Tony Royle came to see his cardiologist to
      seek reassurance that it was OK to participate in an Ironman event,
      having stopped all his medications 18 months after suffering a heart
      attack, the cardiologist was initially a little alarmed. But after
      talking to him, he realised that tonny had made an informed decision
      to stop the medication after suffering side effects, and instead had
      opted for a diet and lifestyle approach to manage his heart disease.
      <br></br>
      <br></br>
      His case is a great example of how evidence-based-medicine should be
      practised. This is the integration of clinical expertise, the best
      available evidence and – most importantly – taking patients’
      preferences and values into consideration. But our healthcare system
      has failed to keep to this gold standard of clinical practice for the
      most important goal of improving patient health outcomes.
      <br></br>
      <br></br>
      The consequences have been devastating. Modern medicine, through over
      prescription, represents a major threat to public health. Peter
      Gøtzsche, co–founder of the reputed Cochrane Collaboration, estimates
      that prescribed medication is the third most common cause of death
      globally after heart disease and cancer. In the UK, use of
      prescription drugs is at an all-time high, with almost half of adults
      on atleast one drug and a quarter on at least three – an increase of
      47% in the past decade. It’s instructive to note that life expectancy
      in UK is stalled since 2010, the slowdown being one of the most
      significant in the world’s leading economies.
    </Typography>
    </Paper>
  </Box>
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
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
    <Paper elevation={9} sx = {{borderRadius: '30px', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
    <PsychologyAltIcon
      style={{
        color: "rgb(8,51,57)",
        fontSize: "50",
        marginRight: "10px",
        marginBottom: "20px",
      }}
    />
    <Typography
      fontSize={22}
      fontWeight={700}
      color="rgb(8,51,57)"
      sx={{ marginBottom: "20px" }}
    >
      Why TwoPaths?
    </Typography>
      <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        My name is Dr. Sanjay Bawa and I’m a Certified Function Medicine
        Practitioner (Psychoneuroimmunology PNI).at Medinstitute in Cyprus.
        I have studied under the worlds top parasitologist and have a unique
        handle on the root causes of Dis-ease that many don’t. I have a
        passion to help people recover from chronic diseases, get their
        health and life back, and feel happy again.
        <br></br>
        <br></br>
         First let me assure you,
        I truly understand what you are going through. I know the pain and
        emotional distress of a disabling chronic disease. I’ve experienced
        the horrible side effects of certain allopathic drugs which can also
        cause death and spent nearly a hundred thousand dollars wasting time
        and effort on appointments tests and procedures . I’ve felt the
        frustration of having my health controlled by a system that wasn’t
        even sure about which disease I’m suffering from. I’ve invested
        years of research, plenty of trial and error, and many thousands of
        dollars to prove there really IS a better way!
      </Typography>
      <Typography
      fontSize={22}
      fontWeight={700}
      color="rgb(8,51,57)"
      sx={{ marginBottom: "10px", marginTop: '10px' }}
    >
      Whats My Secret?
    </Typography>
    <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
    Our Two Life Paths Recovery plan- the easiest, fastest and affordable way to end chronic disease symptoms and get your health and life back on track.

My plan will show you how. And the best part is, it’s easily accessible from the comfort of your home—with plenty of support so you’ll know you’re doing the right things to achieve best results. This will save you years of frustration and thousands of dollars.
    </Typography>
    </Paper>
    </motion.div>
  </Box>
  </Box>
  </Box>

  <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>

<Box sx={{ display: 'flex', paddingTop: '50px' }}>
  <Box
    sx={{
      width: "50vw",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "flex-start",
     
    }}
  >
    <Paper elevation={0} sx = {{borderRadius: '30px', padding: '30px', borderColor: 'white'}}>
    <VpnLockIcon
      style={{
        color: "rgb(8,51,57)",
        fontSize: "50",
        marginRight: "10px",
        marginBottom: "20px",
      }}
    />
    <Typography
      fontSize={22}
      fontWeight={700}
      color="rgb(8,51,57)"
      sx={{ marginBottom: "20px" }}
    >
      The Reality of Western Medicine.
    </Typography>
    <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
      When former airline pilot Tony Royle came to see his cardiologist to
      seek reassurance that it was OK to participate in an Ironman event,
      having stopped all his medications 18 months after suffering a heart
      attack, the cardiologist was initially a little alarmed. But after
      talking to him, he realised that tonny had made an informed decision
      to stop the medication after suffering side effects, and instead had
      opted for a diet and lifestyle approach to manage his heart disease.
      <br></br>
      <br></br>
      His case is a great example of how evidence-based-medicine should be
      practised. This is the integration of clinical expertise, the best
      available evidence and – most importantly – taking patients’
      preferences and values into consideration. But our healthcare system
      has failed to keep to this gold standard of clinical practice for the
      most important goal of improving patient health outcomes.
      <br></br>
      <br></br>
      The consequences have been devastating. Modern medicine, through over
      prescription, represents a major threat to public health. Peter
      Gøtzsche, co–founder of the reputed Cochrane Collaboration, estimates
      that prescribed medication is the third most common cause of death
      globally after heart disease and cancer. In the UK, use of
      prescription drugs is at an all-time high, with almost half of adults
      on atleast one drug and a quarter on at least three – an increase of
      47% in the past decade. It’s instructive to note that life expectancy
      in UK is stalled since 2010, the slowdown being one of the most
      significant in the world’s leading economies.
    </Typography>
    </Paper>
  </Box>
  <Box sx={{ width: "50vw", paddingRight: '20px' }}>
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
    <Paper elevation={9} sx = {{borderRadius: '30px', padding: '30px'}}>
    <PsychologyAltIcon
      style={{
        color: "rgb(8,51,57)",
        fontSize: "50",
        marginRight: "10px",
        marginBottom: "20px",
      }}
    />
    <Typography
      fontSize={22}
      fontWeight={700}
      color="rgb(8,51,57)"
      sx={{ marginBottom: "20px" }}
    >
      Why TwoPaths?
    </Typography>
      <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
        My name is Dr. Sanjay Bawa and I’m a Certified Function Medicine
        Practitioner (Psychoneuroimmunology PNI).at Medinstitute in Cyprus.
        I have studied under the worlds top parasitologist and have a unique
        handle on the root causes of Dis-ease that many don’t. I have a
        passion to help people recover from chronic diseases, get their
        health and life back, and feel happy again.
        <br></br>
        <br></br>
         First let me assure you,
        I truly understand what you are going through. I know the pain and
        emotional distress of a disabling chronic disease. I’ve experienced
        the horrible side effects of certain allopathic drugs which can also
        cause death and spent nearly a hundred thousand dollars wasting time
        and effort on appointments tests and procedures . I’ve felt the
        frustration of having my health controlled by a system that wasn’t
        even sure about which disease I’m suffering from. I’ve invested
        years of research, plenty of trial and error, and many thousands of
        dollars to prove there really IS a better way!
      </Typography>
      <Typography
      fontSize={22}
      fontWeight={700}
      color="rgb(8,51,57)"
      sx={{ marginBottom: "10px", marginTop: '10px' }}
    >
      Whats My Secret?
    </Typography>
    <Typography fontSize={18} fontWeight={300} color="rgb(87, 87, 87)">
    Our Two Life Paths Recovery plan- the easiest, fastest and affordable way to end chronic disease symptoms and get your health and life back on track.

My plan will show you how. And the best part is, it’s easily accessible from the comfort of your home—with plenty of support so you’ll know you’re doing the right things to achieve best results. This will save you years of frustration and thousands of dollars.
    </Typography>
    </Paper>
    </motion.div>
  </Box>
  </Box>
  </Box>
    </Box>
  );
}

export default SectionThree;
