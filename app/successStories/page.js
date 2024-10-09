import React from 'react'
import SectionOne from '../components/successStories/sectionOne'
import SectionTwo from '../components/successStories/sectionTwo'
import { Box } from '@mui/material'
// import SectionThree from '../components/successStories/sectionThree'
// import SectionFour from '../components/recoverypage/sectionFour'
// import SectionFive from '../components/recoverypage/sectionFive'
// import SectionSix from '../components/recoverypage/sectionSix'
import dynamic from 'next/dynamic'
 
const SectionThree = dynamic(() => import('../components/successStories/sectionThree'), { ssr: false })
const SectionSix = dynamic(() => import('../components/recoverypage/sectionSix'), { ssr: false })

function SuccessStories() {
    return (
        
        <Box>
            

        <SectionOne/>
        <SectionTwo/>
        <SectionSix/>

        {/* <SectionFour/> */}
        <SectionThree/>
        {/* <SectionFive/> */}
        </Box>
    )
}

export default SuccessStories
