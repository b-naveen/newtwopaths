import { Box, Typography } from "@mui/material";
import React from "react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import SectionOne from "./sectionOne";

const items = ["Visual Snow", "Tinnitus", "DPDR", "Anxiety", "Panic Attacks"];
const items1 = ["Lyme disease", "Mold toxicity", "CFS", "Autoimmune"];
const items3 = ["Visual Snow", "Tinnitus", "Lyme disease"];
const items4 = ["DPDR", "Anxiety", "Panic Attacks"];
const items5 = ["Mold toxicity", "CFS", "Autoimmune"];

function SectionTwo() {
  return (
    <Box>
      <Box
        sx={{
          display: {
            xs: "none",
            sm: "block",
            md: "block",
            lg: "block",
            xl: "block",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: "100px",
          }}
        >
          <Typography fontSize="40px" fontWeight="400" color="rgb(8,51,57)">
            If You Are Suffering From
          </Typography>
          <Typography fontSize="60px" fontWeight="700" color="rgb(8,51,57)">
            Any of The Following:
          </Typography>
          <Box sx={{ display: "flex" }}>
            {items.map(function (item) {
              return (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingRight: "20px",
                  }}
                >
                  <ArrowRightIcon
                    style={{ color: "green", height: "50px", width: "50px" }}
                  />
                  <Typography fontSize={22}>{item}</Typography>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: "flex" }}>
            {items1.map(function (item) {
              return (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingRight: "20px",
                  }}
                >
                  <ArrowRightIcon
                    style={{ color: "green", height: "50px", width: "50px" }}
                  />
                  <Typography fontSize={22}>{item}</Typography>
                </Box>
              );
            })}
          </Box>
          <Typography
            align="center"
            color="rgb(87, 87, 87)"
            fontSize={20}
            fontWeight={700}
            sx={{ width: "70vw", marginTop: "20px" }}
          >
            This handbook is for you. Armed with the information, you will be
            able to overcome your symptoms and finally have some relief.
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: "100px",
          }}
        >
          <Typography fontSize="25px" fontWeight="400" color="rgb(8,51,57)">
            If You Are Suffering From
          </Typography>
          <Typography align = 'center' fontSize="35px" fontWeight="700" color="rgb(8,51,57)">
            Any of The Following:
          </Typography>
          <Box sx={{ display: "flex", marginTop: '20px' }}>
            {items3.map(function (item) {
              return (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingRight: "20px",
                  }}
                >
                  <ArrowRightIcon
                    style={{ color: "green", height: "50px", width: "50px" }}
                  />
                  <Typography fontSize={18}>{item}</Typography>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: "flex" }}>
            {items4.map(function (item) {
              return (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingRight: "20px",
                  }}
                >
                  <ArrowRightIcon
                    style={{ color: "green", height: "50px", width: "50px" }}
                  />
                  <Typography fontSize={18}>{item}</Typography>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: "flex" }}>
            {items5.map(function (item) {
              return (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingRight: "20px",
                  }}
                >
                  <ArrowRightIcon
                    style={{ color: "green", height: "50px", width: "50px" }}
                  />
                  <Typography fontSize={18}>{item}</Typography>
                </Box>
              );
            })}
          </Box>
          <Typography
            align="center"
            color="rgb(87, 87, 87)"
            fontSize={20}
            fontWeight={700}
            sx={{ width: "90vw", marginTop: "20px" }}
          >
            This handbook is for you. Armed with the information, you will be
            able to overcome your symptoms and finally have some relief.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default SectionTwo;
