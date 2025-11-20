import { Box, Button, Divider, Grid2, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import logo from '/public/logos/logo.svg'
import Link from 'next/link'
function Footer() {
    return (
        <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
    <Box sx = {{height: '50vh', background: 'rgb(8,51,57)', padding: '50px'}}>
            <Grid2 container sx = {{display: 'flex', alignItems: 'center'}}>
                <Grid2 size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Navigation
                    </Typography>
                    <Link href="/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Home
                    </Typography>
                    </Link>
                    <Link href="/recoveryPrograme">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Recovery Program
                    </Typography>
                    </Link>
                    <Link href="/successStories">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Success Stories
                    </Typography>
                    </Link>
                    <Link href="/blog">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Blog Posts
                    </Typography>
                    </Link>
                </Grid2>
                <Grid2 size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Contact and Info
                    </Typography>
                    <Link href="/contactUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact Us
                    </Typography>
                    </Link>
                    <Link href="/aboutUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        About
                    </Typography>
                    </Link>
                    <Link href="/refund">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Refund Policy
                    </Typography>
                    </Link>
                    <Link href="/freeGuide">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Free Guide
                    </Typography>
                    </Link>
                    
                </Grid2>
                <Grid2 size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Follow Us
                    </Typography>
                    <Link href="https://www.youtube.com/@twopaths">
                                        <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Youtube
                    </Typography>
                    </Link>
                    <Link href="https://www.facebook.com/twolifepaths">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Facebook
                    </Typography>
                    </Link>
                    <Link href="https://x.com/two_pathsjake">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Twitter
                    </Typography>
                    </Link>
                    <Link href="https://www.instagram.com/twolifepaths/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Instagram
                    </Typography>
                    </Link>
                    
                </Grid2>
                <Grid2 size = {3} sx = {{justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Link href="https://a027769f.sibforms.com/serve/MUIFAOYVznz5bYKPEAlbd9ajGIUZe2IjBP4kRCvtEdYI8rQWc8EY3W3OE0M7BGqsliDP49nozWHluWamsE6g_H0xvpCbIvMjeFFbz4SkY0nNhSF4VFMnOQX2clyznGCQrEwc07am2f5TYXdqLKe2VJFNVe8wnkhRih7TIByfo8Ccx2GKyPEyJu_PuqVL2t7M4T0orsM-L_WQkpd6">
                    <Button variant = 'contained' size='large' sx = {{backgroundColor: 'red'}}>
                        Join Our Newsletter
                    </Button>
                    </Link>
                    <Box sx = {{display: 'flex', marginTop: '10px'}}>
                    <a target="_blank" href="https://www.instagram.com/twolifepaths/" rel="noopener noreferrer">
      <Image src="/images/instagram.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.facebook.com/twolifepaths" rel="noopener noreferrer">
      <Image src="/images/facebook.gif" height={60} width={60} />
    </a>

    <a target="_blank" href="https://x.com/two_pathsjake" rel="noopener noreferrer">
      <Image src="/images/twitter.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.youtube.com/@twopaths" rel="noopener noreferrer">
      <Image src="/images/youtube.gif" height={60} width={60}  />
    </a>
                    </Box>
                
                </Grid2>
               

            </Grid2>
            <div style = {{display: 'flex', flexDirection: 'row', paddingTop: '40px', alignItems: 'center'}}> 
            <Image
                  src={logo}
                  width={50}
                  height={50}
                  alt="Picture of the author"
                />
                 <Typography color= 'White' fontSize = {26} fontWeight= {700} >
                        TwoPaths
                    </Typography>
                    <Divider orientation="vertical" variant = 'fullWidth' sx = {{background: 'white', height: '40px', marginLeft: '20px', marginRight: '20px'}} />
                    <Typography color= 'White' fontSize = {18} fontWeight= {300} >
                        Copyright @ 2024 Twopaths.
                    </Typography>
                    </div>
                    
        </Box>
        </Box>


        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <Box sx = {{background: 'rgb(8,51,57)', padding: '10px', marginTop: '30px'}}>
            <Grid2 container sx = {{display: 'flex', alignItems: 'center'}}>
                <Grid2  size = {4}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Navigation
                    </Typography>
                    <Link href="/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Home
                    </Typography>
                    </Link>
                    <Link href="/recoveryPrograme">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Recovery 
                    </Typography>
                    </Link>
                    <Link href="/successStories">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Success Stories
                    </Typography>
                    </Link>
                    <Link href="/blog">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Blog Posts
                    </Typography>
                    </Link>
                </Grid2>
                <Grid2  size = {4} sx = {{paddingLeft: '10px'}}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Info
                    </Typography>
                    <Link href="/contactUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact Us
                    </Typography>
                    </Link>
                    <Link href="/aboutUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        About
                    </Typography>
                    </Link>
                    <Link href="/refund">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Refund Policy
                    </Typography>
                    </Link>
                    <Link href="/freeGuide">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Free Guide
                    </Typography>
                    </Link>
                    
                </Grid2>
                <Grid2  size = {4}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Follow Us
                    </Typography>
                    <Link href="https://www.youtube.com/@twopaths">
                                        <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Youtube
                    </Typography>
                    </Link>
                    <Link href="https://www.facebook.com/twolifepaths">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Facebook
                    </Typography>
                    </Link>
                    <Link href="https://x.com/two_pathsjake">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Twitter
                    </Typography>
                    </Link>
                    <Link href="https://www.instagram.com/twolifepaths/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Instagram
                    </Typography>
                    </Link>
                    
                </Grid2>
                </Grid2>

                <Grid2 size = {3} sx = {{justifyContent: 'center', marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Link href="https://a027769f.sibforms.com/serve/MUIFAOYVznz5bYKPEAlbd9ajGIUZe2IjBP4kRCvtEdYI8rQWc8EY3W3OE0M7BGqsliDP49nozWHluWamsE6g_H0xvpCbIvMjeFFbz4SkY0nNhSF4VFMnOQX2clyznGCQrEwc07am2f5TYXdqLKe2VJFNVe8wnkhRih7TIByfo8Ccx2GKyPEyJu_PuqVL2t7M4T0orsM-L_WQkpd6">
                    <Button variant = 'contained' size='large' sx = {{backgroundColor: 'red'}}>
                        Join Our Newsletter
                    </Button>
                    </Link>
                    <Box sx = {{display: 'flex', marginTop: '10px'}}>
                    <a target="_blank" href="https://www.instagram.com/twolifepaths/" rel="noopener noreferrer">
      <Image src="/images/instagram.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.facebook.com/twolifepaths" rel="noopener noreferrer">
      <Image src="/images/facebook.gif" height={60} width={60} />
    </a>

    <a target="_blank" href="https://x.com/two_pathsjake" rel="noopener noreferrer">
      <Image src="/images/twitter.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.youtube.com/@twopaths" rel="noopener noreferrer">
      <Image src="/images/youtube.gif" height={60} width={60} />
    </a>
                    </Box>
                
                </Grid2>
               

            <div style = {{display: 'flex', flexDirection: 'row', paddingTop: '40px', alignItems: 'center'}}> 
            <Image
                  src={logo}
                  width={50}
                  height={50}
                  alt="Picture of the author"
                />
                 <Typography color= 'White' fontSize = {26} fontWeight= {700} >
                        TwoPaths
                    </Typography>
                    <Divider orientation="vertical" variant = 'fullWidth' sx = {{background: 'white', height: '40px', marginLeft: '20px', marginRight: '20px'}} />
                    <Typography color= 'White' fontSize = {18} fontWeight= {300} >
                        Copyright @ 2024 Twopaths.
                    </Typography>
                    </div>
                    
        </Box>
        </Box>
        <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
        <Box sx = {{background: 'rgb(8,51,57)', padding: '50px'}}>
            <Grid2 container sx = {{display: 'flex', alignItems: 'center'}}>
                <Grid2  size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Navigation
                    </Typography>
                    <Link href="/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Home
                    </Typography>
                    </Link>
                    <Link href="/recoveryPrograme">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Recovery Program
                    </Typography>
                    </Link>
                    <Link href="/successStories">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Success Stories
                    </Typography>
                    </Link>
                    <Link href="/blog">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Blog Posts
                    </Typography>
                    </Link>
                </Grid2>
                <Grid2  size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Contact and Info
                    </Typography>
                    <Link href="/contactUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact Us
                    </Typography>
                    </Link>
                    <Link href="/aboutUs">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        About
                    </Typography>
                    </Link>
                    <Link href="/refund">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Refund Policy
                    </Typography>
                    </Link>
                    <Link href="/freeGuide">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Free Guide
                    </Typography>
                    </Link>
                    
                </Grid2>
                <Grid2  size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Follow Us
                    </Typography>
                    <Link href="https://www.youtube.com/@twopaths">
                                        <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Youtube
                    </Typography>
                    </Link>
                    <Link href="https://www.facebook.com/twolifepaths">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Facebook
                    </Typography>
                    </Link>
                    <Link href="https://x.com/two_pathsjake">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Twitter
                    </Typography>
                    </Link>
                    <Link href="https://www.instagram.com/twolifepaths/">
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Instagram
                    </Typography>
                    </Link>
                    
                </Grid2>
                <Grid2 size = {3} sx = {{justifyContent: 'center', marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Link href="https://a027769f.sibforms.com/serve/MUIFAOYVznz5bYKPEAlbd9ajGIUZe2IjBP4kRCvtEdYI8rQWc8EY3W3OE0M7BGqsliDP49nozWHluWamsE6g_H0xvpCbIvMjeFFbz4SkY0nNhSF4VFMnOQX2clyznGCQrEwc07am2f5TYXdqLKe2VJFNVe8wnkhRih7TIByfo8Ccx2GKyPEyJu_PuqVL2t7M4T0orsM-L_WQkpd6">
                    <Button variant = 'contained' size='large' sx = {{backgroundColor: 'red'}}>
                        Join Our Newsletter
                    </Button>
                    </Link>
                    <Box sx = {{display: 'flex', marginTop: '10px'}}>
                    <a target="_blank" href="https://www.instagram.com/twolifepaths/" rel="noopener noreferrer">
      <Image src="/images/instagram.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.facebook.com/twolifepaths" rel="noopener noreferrer">
      <Image src="/images/facebook.gif" height={60} width={60} />
    </a>

    <a target="_blank" href="https://x.com/two_pathsjake" rel="noopener noreferrer">
      <Image src="/images/twitter.gif" height={60} width={60} />
    </a>
    <a target="_blank" href="https://www.youtube.com/@twopaths" rel="noopener noreferrer">
      <Image src="/images/youtube.gif" height={60} width={60} />
    </a>
                    </Box>
                
                </Grid2>
               

            </Grid2>
            <div style = {{display: 'flex', flexDirection: 'row', paddingTop: '40px', alignItems: 'center'}}> 
            <Image
                  src={logo}
                  width={50}
                  height={50}
                  alt="Picture of the author"
                />
                 <Typography color= 'White' fontSize = {26} fontWeight= {700} >
                        TwoPaths
                    </Typography>
                    <Divider orientation="vertical" variant = 'fullWidth' sx = {{background: 'white', height: '40px', marginLeft: '20px', marginRight: '20px'}} />
                    <Typography color= 'White' fontSize = {18} fontWeight= {300} >
                        Copyright @ 2024 Twopaths.
                    </Typography>
                    </div>
                    
        </Box>
        </Box>
        </Box>
    )
}

export default Footer
