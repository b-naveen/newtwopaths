"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";
import { Box, Paper, Typography } from "@mui/material";
import SectionOne from './sectionOne'
import SectionTwo from './sectionTwo'
import SectionThree from './sectionThree'
export default function Contact() {
 
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

    <SectionOne/>
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
<SectionThree/>
    
    </Box>

    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
<SectionTwo/>
    </Box>
    </Box>
  );
}
