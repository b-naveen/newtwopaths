import { Box, Typography } from '@mui/material'
import React from 'react'
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import SectionOne from './sectionOne'
import SectionTwo from './sectionTwo'


function FreeGuide() {
    return (
        <Box>
        <SectionTwo/>
            <SectionOne/>
        </Box>
    )
}

export default FreeGuide
