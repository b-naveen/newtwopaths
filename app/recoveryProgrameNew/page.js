import React from 'react'
import SectionOne from '../components/recoverypage/sectionOne'
import SectionTwo from '../components/recoverypage/sectionTwo'
import { Box } from '@mui/material'
import SectionThree from '../components/recoverypage/sectionThree'
import SectionFour from '../components/recoverypage/sectionFour'
import SectionFive from '../components/recoverypage/sectionFive'
// import SectionSix from '../components/recoverypage/sectionSix'
import dynamic from 'next/dynamic'
 import FaqSection from "../components/faqs/faq"
const SectionSix = dynamic(() => import('../components/recoverypage/sectionSix'), { ssr: false })
const SectionSeven = dynamic(() => import('../components/recoverypage/sectionSeven'), { ssr: false })

function RecoveryProgram() {
    return (
        <Box>
        <SectionOne/>
        <SectionTwo/>
        
        <SectionFour/>
        <SectionThree/>
        <SectionFive/>
        {/* <SectionSix/> */}
        <SectionSeven/>
        <FaqSection/>
        </Box>
    )
}

export default RecoveryProgram
