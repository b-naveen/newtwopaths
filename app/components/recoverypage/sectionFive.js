import { Box, Paper, Typography } from '@mui/material'
import React from 'react'
import TaskAltIcon from "@mui/icons-material/TaskAlt";

function SectionFive() {
    return (
        <Box sx = {{ display: 'flex', justifyContent: 'center', height: '100vh' }}>
        <Paper
        elevation={0}
        sx={{
          borderRadius: "30px",
          background: "#e6ffe6",
          width: "95vw",
          padding: "50px",
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        
        <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
          Our Recovery Plan
        </Typography>
        <Typography
          fontSize="55px"
          fontWeight="700"
          color="rgb(8,51,57)"
          sx={{ lineHeight: "50px", paddingBottom: "20px" }}
        >
          Individualised Health
        </Typography>
        <Typography
          fontSize={20}
          fontWeight={400}
          align="left"
          sx={{ color: "rgb(87, 87, 87)", marginTop: "10px" }}
        >
          Health is an individual journey, therefore our services are entirely
          personalised and include any combination of the following:{" "}
        </Typography>
        <Box sx = {{display: 'flex'}}>
        <Box sx = {{width: '48vw', display: 'flex', flexDirection: 'column', justifyCOntent: 'center', alignItems: 'center'}}>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
            Mobility Improvement
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Improvement of memory, concentration and attention.
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Feel happy and grateful for a second chance
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Feel younger and have a greater sense of optimal health
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Regualte blood pressure and cholesterol
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Clears your system of toxins and parasites
          </Typography>
        </Box>
        </Box>
        <Box sx = {{width: '50vw', display: 'flex', flexDirection: 'column', justifyCOntent: 'center', alignItems: 'center'}}>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Regain your health so you can go back to work
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Nervous system regulation
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Reduce muscle spasticity and tightness
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Feel energized
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Get rid of mental fog and have mental clarity
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <TaskAltIcon style={{ color: "rgb(8,51,57)", fontSize: "30", marginRight: '10px' }} />
          <Typography fontSize="18px" fontWeight="300" color="rgb(87, 87, 87)">
          Reduce pain and inflamation
          </Typography>
        </Box>
        </Box>
        </Box>
      </Paper>
      </Box>
    )
}

export default SectionFive



