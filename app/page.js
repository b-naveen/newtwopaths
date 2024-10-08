import Image from "next/image";
import localFont from 'next/font/local'
import { Box, Paper, Typography } from "@mui/material";
import SectionOne from './components/homepage/sectionOne'
import SectionTwo from "./components/homepage/sectionTwo";
import SectionThree from "./components/homepage/sectionThree";
import SectionFour from './components/homepage/sectionFour'
import SectionFive from "./components/homepage/sectionFive";
import SectionSix from "./components/homepage/sectionSix";

export default function Home() {
  return (
    <div >
      <SectionOne/>
      <SectionThree/>
      <SectionTwo/>
      
      <SectionFour/>
      <SectionFive/>
      <SectionSix/>
    </div>
  );
}
