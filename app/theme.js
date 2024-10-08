'use client';
import localFont from 'next/font/local'
import { createTheme } from '@mui/material/styles';
// import FuturaPT from './fonts/FuturaCyrillicBold.ttf'
// import FuturaPTBook from './fonts/FuturaCyrillicBook.woff'
// import FuturaPTDemi from './fonts/FuturaCyrillicDemi.woff'
// import FuturaPTExtraBold from './fonts/FuturaCyrillicExtraBold.woff'
// import FuturaPTHeavy from './fonts/FuturaCyrillicHeavy.woff'
// import FuturaPTLight from './fonts/FuturaCyrillicLight.woff'
// import FuturaPTMedium from './fonts/FuturaCyrillicMedium.woff'
// import FuturaPTBold from './fonts/FuturaPT-Bold.woff2'

const theme = createTheme({
    typography: {
      fontFamily: "FuturaPT"
    },
    button: {
        textTransform: 'none'
      },
    
  });
  

export default theme;
