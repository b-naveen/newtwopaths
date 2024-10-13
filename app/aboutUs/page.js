import React from 'react'
import SectionOne from '../components/about/sectionOne'
// import SectionTwo from '../components/successStories/sectionTwo'
import { Box } from '@mui/material'
// import SectionThree from '../components/successStories/sectionThree'
// import SectionFour from '../components/recoverypage/sectionFour'
import SectionFive from '../components/about/sectionFive'
// // import SectionSix from '../components/recoverypage/sectionSix'
import dynamic from 'next/dynamic'
 import SectionSeven from '../components/about/sectionSeven'
// const SectionThree = dynamic(() => import('../components/successStories/sectionThree'), { ssr: false })

function SuccessStories() {
    return (
        <Box>
        <SectionOne/>
        {/* <SectionTwo/> */}
        
        {/* <SectionFour/> */}
        {/* <SectionThree/> */}
        <SectionFive/>
        <SectionSeven/>
        {/* <SectionSix/> */}
        </Box>
    )
}

export default SuccessStories
