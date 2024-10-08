import { Box, Button, Divider, Grid2, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import logo from '/public/logos/logo.svg'

function Footer() {
    return (
        <Box sx = {{height: '50vh', background: 'rgb(8,51,57)', padding: '50px'}}>
            <Grid2 container sx = {{display: 'flex', alignItems: 'center'}}>
                <Grid2 item size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Navigation
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Home
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Recovery Programe
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Success Stories
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact
                    </Typography>
                </Grid2>
                <Grid2 item size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Contact and Info
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact Us
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Provacy Policy
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Terms and Conditions
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact
                    </Typography>
                    
                </Grid2>
                <Grid2 item size = {3}>
                    <Typography color= 'White' fontSize = {22} fontWeight= {700} sx = {{marginBottom: '20px'}}>
                        Follow Us
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Home
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Recovery Programe
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Success Stories
                    </Typography>
                    <Typography color= 'White' fontSize = {18} fontWeight= {300}>
                        Contact
                    </Typography>
                    
                </Grid2>
                <Grid2 item size = {3} sx = {{justifyContent: 'center', display: 'flex'}}>
                    <Button variant = 'contained' size='large' sx = {{backgroundColor: 'red'}}>
                        Join Our Newsletter
                    </Button>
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
    )
}

export default Footer
