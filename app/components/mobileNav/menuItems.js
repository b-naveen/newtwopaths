import { Box, Button } from '@mui/material'
import React from 'react'
import Link from 'next/link'

function MenuItems() {
    return (
        <Box sx = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '50px'}}>
<Link href="/">
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Home
                </Button>
                </Link>
                <Link href="/recoveryPrograme">
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Recovery Program
                </Button>    
                </Link>  
                <Link href="/successStories">         
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Success Stories
                </Button>   
                </Link>       
                <Link href="/aboutUs">      
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  About Us
                </Button>     
                </Link>        
                <Link href="/blog">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Blog Posts
                </Button>    
                </Link>         
                <Link href="/freeGuide">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Free Guide
                </Button>    
                </Link>         
                <Link href="/donations">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Donate
                </Button>    
                </Link>         
                <Link href="/faq">   
                <Button
                  variant="text"
                  sx={{
                    borderRadius: "30px",
                    color: "rgb(87, 87, 87)",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "18px",
                    paddingRight: '35px',
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "green",
                      textDecoration: "underline",
                      textUnderlineOffset: "10px",
                    },
                  }}
                >
                  Faqs
                </Button>    
                </Link>         
                <Link href="/contactUs">      
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: "50px",
                    color: "green",
                    textTransform: "none",
                    fontWeight: "300",
                    fontSize: "15px",
                    marginRight: '20px',
                    borderColor: 'green',
                    paddingLeft: '20px',
                    paddingRight: '20px',
                    marginTop: '20px',
                    height: '40px',
                    "&:hover": {
                      backgroundColor: "green",
                      color: "white",
                      
                    },
                  }}
                >
                  Get in Touch
                </Button>
                </Link>
        </Box>
    )
}

export default MenuItems
