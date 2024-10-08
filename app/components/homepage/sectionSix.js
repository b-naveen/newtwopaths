import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";

function SectionSix() {
  return (
    <Box>
      <Paper sx={{ borderRadius: "30px", background: "#e6ffe6", display: 'flex', padding: '50px', margin: '30px' }}>
      <Box sx = {{width: '60vw', display: 'flex', flexDirection: 'column', paddingLeft: '70px'}}>
      <Typography fontSize="40px" fontWeight="700" color="rgb(8,51,57)" sx = {{lineHeight: '50px', marginBottom: '30px'}}>
              SignUp To The Two Paths Newsletter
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
  );
}

export default SectionSix;
