import { Box, Divider, Grid2, Typography } from "@mui/material";
import React from "react";
import styles from "../navBar.module.css";
import Image from "next/image";
import sanjay5 from "/public/images/sanjay5.png";
import leaf from "/public/images/leaf.png";

function SectionFive() {
  return (
    <Box>
      <Box sx={{ display: { xs: "none", lg: "block", xl: "block" } }}>
        <Box
          sx={{
            display: "flex",
            // height: "120vh",
            width: "98vw",
            flexDirection: "column",
            marginTop: '100px'
          }}
        >
          <Box
            sx={{
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
              marginBottom: '50px'
            }}
          >
            <Box sx={{ width: "50vw" }}>
              <div className={styles.imgAbout}>
                <Image
                  src={sanjay5}
                  width={500}
                  height={500}
                  alt="Picture of the author"
                  quality={70}
                />
              </div>
              {/* <div>
          <div className={styles.img2About}>
            <Image
              src={leaf}
              width={400}
              height={400}
              alt="Picture of the author"
              quality={100}
            />
          </div>
          <div className={styles.img3About}>
            <Image
              src={leaf}
              width={800}
              height={800}
              alt="Picture of the author"
              quality={70}
            />
          </div>
        </div> */}
            </Box>
            <Box sx={{ width: "50vw", padding: "10px" }}>
              <Typography fontSize={40} fontWeight={300} color="rgb(8,51,57)">
                Meet
              </Typography>
              <Typography
                fontSize={60}
                fontWeight={700}
                color="rgb(8,51,57)"
                sx={{ marginTop: "-15px", marginBottom: "10px" }}
              >
                Dr. Jay Bawa
              </Typography>
              <Typography fontSize={26} fontWeight={700} color="green">
                Founder, TwoPaths
              </Typography>
              <Typography fontSize={18} fontWeight={100} color="green">
                Functional medicine practitioner in Psychoneuroimmunology
              </Typography>
              <Typography
                fontSize={18}
                fontWeight={300}
                color="rgb(87, 87, 87)"
                align="justify"
                sx={{ width: "40vw", paddingTop: "20px" }}
              >
                Dr. Jay Bawa’s dedication to restoring health through a
                comprehensive approach began when his mother fell foul of a
                corrupt and health service that isn’t fit for purpose. As a
                child, Dr. Jay observed her condition worsening over the years,
                with new medications and symptoms added annually, providing
                temporary relief for one issue before another arose. Eventually,
                this led to cancer and two surgeries. This experience fueled Dr.
                Jay’s commitment to uncovering the root causes of health
                conditions to halt progression, preventing others from enduring
                similar stories.
                <br></br>
                <br></br>
                Dr. Jay Bawa is a qualified functional medicine Doctor
                (Psychoneuroimmunology) and helps people get the root causes of
                their illness and develop an action plan to put them on the path
                to recovery.
                <br></br>
                <br></br>
                His continuous education includes courses on Mastering
                Functional Blood Chemistry, Mastering Thyroid, Mastering Brain
                Chemistry, and training with experts in Lyme disease nutrition
                and parasitology.
              </Typography>
            </Box>
          </Box>
          {/* <Divider
            variant="inset"
            sx={{
              background: "rgb(8,51,57)",
              height: "2px",
              width: "1200px",
              marginBottom: "50px",
              marginTop: "-5px",
            }}
          /> */}
        </Box>
      </Box>

      <Box sx={{ display: { xs: "block", sm: "none" } }}>
        <Box
          sx={{
            display: "flex",
            width: "98vw",
            flexDirection: "column",
            marginTop: '50px',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
         
            <Typography align='center' fontSize={40} fontWeight={300} color="rgb(8,51,57)">
              Meet
            </Typography>
            <Typography
              fontSize={60}
              fontWeight={700}
              align='center'
              color="rgb(8,51,57)"
              sx={{ marginTop: "-15px", marginBottom: "10px" }}
            >
               Dr. Jay Bawa
            </Typography>
            <div className={styles.imgAbout}>
              <Image
                src={sanjay5}
                width={300}
                height={300}
                alt="Picture of the author"
                quality={70}
              />
                      <Divider variant="inset" sx = {{background: 'rgb(8,51,57)', height: '2px', width: '280px', marginLeft: '10px'}} />

            </div>

            <Typography fontSize={26} fontWeight={700} color="green" sx = {{marginTop: '30px'}}>
             Founder, TwoPaths
            </Typography>
            <Typography align = 'center' fontSize={18} fontWeight={100} color="green">
              Functional medicine practitioner in Psychoneuroimmunology
            </Typography>
            <Typography
              fontSize={18}
              fontWeight={300}
              color="rgb(87, 87, 87)"
              align="justify"
              sx={{ padding: "20px" }}
            >
              Dr. Jay Bawa’s dedication to restoring health through a
              comprehensive approach began when his mother fell foul of a
              corrupt and health service that isn’t fit for purpose. As a child,
              Dr. Jay observed her condition worsening over the years, with new
              medications and symptoms added annually, providing temporary
              relief for one issue before another arose. Eventually, this led to
              cancer and two surgeries. This experience fueled Dr. Jay’s
              commitment to uncovering the root causes of health conditions to
              halt progression, preventing others from enduring similar stories.
              <br></br>
              <br></br>
              Dr. Jay Bawa is a qualified functional medicine Doctor
              (Psychoneuroimmunology) and helps people get the root causes of
              their illness and develop an action plan to put them on the path
              to recovery.
              <br></br>
              <br></br>
              His continuous education includes courses on Mastering Functional
              Blood Chemistry, Mastering Thyroid, Mastering Brain Chemistry, and
              training with experts in Lyme disease nutrition and parasitology.
            </Typography>
        </Box>
      </Box>

      <Box
        sx={{ display: { xs: "none", sm: "block", md: "block", lg: "none" } }}
      >
        <Box
          sx={{
            display: "flex",
            width: "98vw",
            flexDirection: "column",
            marginTop: '100px'
          }}
        >
          <Box
            sx={{
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
            }}
          >
            <Box sx={{ width: "50vw" }}>
              <div className={styles.imgAbout}>
                <Image
                  src={sanjay5}
                  width={500}
                  height={500}
                  alt="Picture of the author"
                  quality={70}
                />
              </div>
              {/* <div>
          <div className={styles.img2About}>
            <Image
              src={leaf}
              width={400}
              height={400}
              alt="Picture of the author"
              quality={100}
            />
          </div>
          <div className={styles.img3About}>
            <Image
              src={leaf}
              width={800}
              height={800}
              alt="Picture of the author"
              quality={70}
            />
          </div>
        </div> */}
            </Box>
            <Box sx={{ width: "50vw", padding: "10px" }}>
              <Typography fontSize={40} fontWeight={300} color="rgb(8,51,57)">
                Meet
              </Typography>
              <Typography
                fontSize={60}
                fontWeight={700}
                color="rgb(8,51,57)"
                sx={{ marginTop: "-15px", marginBottom: "10px" }}
              >
                Dr. Jay Bawa
              </Typography>
              <Typography fontSize={26} fontWeight={700} color="green">
                Founder, TwoPaths
              </Typography>
              <Typography fontSize={18} fontWeight={100} color="green">
                Functional medicine practitioner in Psychoneuroimmunology
              </Typography>
              <Typography
                fontSize={18}
                fontWeight={300}
                color="rgb(87, 87, 87)"
                align="justify"
                sx={{ width: "45vw", paddingTop: "20px" }}
              >
                Dr. Jay Bawa’s dedication to restoring health through a
                comprehensive approach began when his mother fell foul of a
                corrupt and health service that isn’t fit for purpose. As a
                child, Dr. Jay observed her condition worsening over the years,
                with new medications and symptoms added annually, providing
                temporary relief for one issue before another arose. Eventually,
                this led to cancer and two surgeries. This experience fueled Dr.
                Jay’s commitment to uncovering the root causes of health
                conditions to halt progression, preventing others from enduring
                similar stories.
                <br></br>
                <br></br>
                Dr. Jay Bawa is a qualified functional medicine Doctor
                (Psychoneuroimmunology) and helps people get the root causes of
                their illness and develop an action plan to put them on the path
                to recovery.
                <br></br>
                <br></br>
                His continuous education includes courses on Mastering
                Functional Blood Chemistry, Mastering Thyroid, Mastering Brain
                Chemistry, and training with experts in Lyme disease nutrition
                and parasitology.
              </Typography>
            </Box>
          </Box>
          {/* <Divider
            variant="inset"
            sx={{
              background: "rgb(8,51,57)",
              height: "2px",
              width: "1200px",
              marginBottom: "50px",
              marginTop: "-5px",
            }}
          /> */}
        </Box>
      </Box>
    </Box>
  );
}

export default SectionFive;
