import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";

function SectionSix() {
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

      <Paper sx={{ borderRadius: "30px", background: "#e6ffe6", display: 'flex', padding: '50px', margin: '30px' }}>
      <Box sx = {{width: '60vw', display: 'flex', flexDirection: 'column', paddingLeft: '70px'}}>
      <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', marginBottom: '30px'}}>
              Sign Up To The Two Paths Newsletter
            </Typography>
            <Typography fontSize="20px" fontWeight="400">
            Get the Editor’s picks of the week delivered straight to your inbox!
            </Typography>
            </Box>
            <Box sx = {{width: '40vw', display: 'flex', flexDirection: 'column',  justifyContent: 'center'}}>
            <Button
              variant="outlined"
              sx={{
                width: '300px',
                borderRadius: "50px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                marginRight: "50px",
                backgroundColor: "green",
                paddingLeft: "20px",
                paddingRight: "20px",
                height: "40px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button>
            </Box>
      </Paper>
    </Box>
    <Box sx={{ display: { xs: 'block', sm: 'none', marginTop: '30px' } }}>

      <Paper sx={{ borderRadius: "30px", background: "#e6ffe6", display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '20px', margin: '3px' }}>
      <Box sx = {{display: 'flex', flexDirection: 'column'}}>
      <Typography align = 'center' fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', marginBottom: '30px'}}>
              Sign Up To The Two Paths Newsletter
            </Typography>
            <Typography align = 'center' fontSize="20px" fontWeight="400">
            Get the Editor’s picks of the week delivered straight to your inbox!
            </Typography>
            </Box>
            <Button
              variant="outlined"
              sx={{
                width: '300px',
                borderRadius: "50px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                backgroundColor: "green",
                paddingLeft: "20px",
                paddingRight: "20px",
                height: "40px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button>
      </Paper>
    </Box>
    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none', marginTop: '100px' } }}>

      <Paper sx={{ borderRadius: "30px", background: "#e6ffe6", display: 'flex', padding: '50px', margin: '30px' }}>
      <Box sx = {{width: '60vw', display: 'flex', flexDirection: 'column', paddingLeft: '0px'}}>
      <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', marginBottom: '30px'}}>
              Sign Up To The Two Paths Newsletter
            </Typography>
            <Typography fontSize="20px" fontWeight="400">
            Get the Editor’s picks of the week delivered straight to your inbox!
            </Typography>
            </Box>
            <Box sx = {{width: '40vw', display: 'flex', flexDirection: 'column',  justifyContent: 'center'}}>
            <Button
              variant="outlined"
              sx={{
                width: '300px',
                borderRadius: "50px",
                color: "white",
                textTransform: "none",
                fontWeight: "300",
                fontSize: "15px",
                marginRight: "50px",
                backgroundColor: "green",
                paddingLeft: "20px",
                paddingRight: "20px",
                height: "40px",
                boxShadow: "4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)",
                marginTop: "20px",
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              Schedule a Free Call
            </Button>
            </Box>
      </Paper>
    </Box>
    
    </Box>
  );
}

export default SectionSix;
