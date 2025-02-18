import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Box, Button } from '@mui/material';
import Link from 'next/link';

export default function AccordionExpandIcon() {
  return (
    <Box sx = {{width: '100vw', display: 'flex', flexDirection: 'column', marginTop: '70px', justifyContent: 'center', alignItems: 'center'}}>
       <Typography sx = {{fontWeight: '700', fontSize: '30px', marginBottom: '20px'}}>
       We are here to help!
      </Typography>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">+ Do you accept insurance?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          Insurance - functional medicine is currently not included in incsurance coverage.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ Can you do virtual telemedicine consults?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          We offer virtual appointments and collaborate with people worldwide through Zoom and phone calls.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ What conditions do you specialize in?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          We collaborate with a diverse range of clients, recognizing that the root cause of most diseases often stems from an accumulation of toxins and infections. Our focus primarily revolves around addressing conditions such as Lyme disease and co-infections,visual snow, hppd PANS/PANDAS, parasites, fatigue, thyroid issues, infertility, hormone imbalances, autoimmune disorders, and chronic illnesses. We thrive on engaging with complex cases, and our guiding principle is, "I may not be your initial doctor, but I aspire to be your final one."
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ Do you prescribe pharmaceuticals as part of your protocols?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          No, we do not. Our approach relies heavily on natural nutraceuticals, including herbal support, vitamins, and minerals, along with structural work and detox modalities such as saunas, castor oil packs, and other external therapies in our protocols. In addition to this, we focus on nervous system regulation in a majority of our clients as well. These methods are designed to reduce toxin, infection, and chronic stress levels, allowing the body to regain its ability for self-regulation.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ Do you have "one size fits all" protocols for different conditions?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          No, each protocol for any issue is specifically tailored to the needs of that individual. We rotate protocols based on the priority of what needs to be addressed at that time, to help work through the different layers of the bodys needs.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ What age range of clients do you see?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          We have effectively assisted clients across a broad spectrum of ages! Our youngest client was below the age of 1, while our most senior client was 94 years old.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ I have been to so many practitioners and have not gotten better, is there hope for me?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          While you are still breathing, hope is alive! We completely understand the reluctance that many people may have in investing in another practitioner, especially after previous experiences fell short of expectations. Our goal is to be the LAST doctor you need to see. We create personalized protocols based on your unique biochemical individuality, steering away from generic, one-size-fits-all approaches.
<br></br>
To provide assurance, we have numerous positive reviews and testimonials that offer insights into the experiences of others who have worked with us to address their health issues. Additionally, we offer a wealth of free resources, including research articles, posts on Facebook and Instagram, and videos related to the conditions we address.
<br></br>

You can find these resources on our website, Facebook page, and the True Healing Strategies Facebook group. Feel free to explore the videos on our YouTube channel and join our Facebook group to witness how we engage directly with individuals we have helped, connect with the community, and address any questions you may have.
<br></br>

Your confidence in choosing to work with us is paramount, and we encourage you to thoroughly explore our resources before making a commitment
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ I am sensitive to everything, I even react to drinking water! Can you really help me?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          Over time, we have honed our expertise in managing situations involving extreme sensitivity, including issues related to CIRS, Mast Cell Activation Syndrome (MCAS), and histamine problems. In cases where the body is overloaded and overly reactive, we have developed effective methods to facilitate the clearance of toxins and infections.          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion sx = {{width: '80vw'}}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">+ Can you do virtual telemedicine consults?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          We offer virtual appointments and collaborate with people worldwide through Zoom and phone calls.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Typography sx = {{fontWeight: '700', fontSize: '30px', marginTop: '30px'}}>
      Still Have questions?
      </Typography>
      <Link href = 'https://calendly.com/twolifepath'>
            <Button
              variant="outlined"
              sx={{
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
                marginBottom: '30px',
                "&:hover": {
                  backgroundColor: "rgb(8,51,57)",
                  color: "white",
                  boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                  marginTop: "20px",
                  fontSize: "18px",
                },
              }}
            >
              I have more questions!
            </Button>
            </Link>
    </Box>
  );
}