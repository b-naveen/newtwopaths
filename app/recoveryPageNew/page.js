    import React from 'react'
    import SectionOne from './recoverypage/sectionOne'
    import SectionTwo from './recoverypage/sectionTwo'
    import { Box } from '@mui/material'
    import SectionThree from './recoverypage/sectionThree'
    import SectionFour from './recoverypage/sectionFour'
    import SectionFive from './recoverypage/sectionFive'
    import SectionEight from './recoverypage/sectionEight'
    import SectionNine from './recoverypage/sectionNine'
    import SectionTen from './recoverypage/sectionTen'
    import SectionEleven from './recoverypage/sectionEleven'

    // import SectionSix from '../components/recoverypage/sectionSix'
    import dynamic from 'next/dynamic'
     import FaqSection from "../components/faqs/faq"
    const SectionSix = dynamic(() => import('./recoverypage/sectionSix'), { ssr: false })
    const SectionSeven = dynamic(() => import('./recoverypage/sectionSeven'), { ssr: false })

    function RecoveryProgramNew() {
        return (
            <Box>
            <SectionOne/>
            <SectionEight/>
            <SectionTen/>
            <SectionTwo/>
            
            <SectionFour/>
            <SectionNine/>

            <SectionThree/>
            
            <SectionFive/>
            <SectionEleven/>
            <SectionSeven/>
            <FaqSection/>
            </Box>
        )
    }

    export default RecoveryProgramNew
