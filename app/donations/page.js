import Image from "next/image";
import localFont from "next/font/local";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import about from "/public/images/yoga.jpg";
import recover2 from "/public/images/recover2.png";
import recover3 from "/public/images/recover3.png";
import yoga from "/public/images/paths.jpg"
import styles from '../components/navBar.module.css'
import Link from "next/link";

export default function SectionOne() {
    return (
        <Box>
            <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>

                <Box sx={{ display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center' }}>
                    <Paper
                        sx={{
                            height: "95vh",
                            width: "97vw",
                            borderRadius: "30px",
                            background: "#e6ffe6",
                            marginTop: "-7vh",
                            display: 'flex',
                        }}
                    >
                        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
                        <Box
                            sx={{
                                width: '50vw',
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "flex-start",
                                height: "95vh",
                                flexDirection: "column",

                                paddingLeft: "130px",
                                // paddingRight: "120px",
                                //   position: "absolute",
                            }}
                        >
                            {/* <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Success
            </Typography> */}
                            <Typography fontSize="81px" fontWeight="700" color="rgb(8,51,57)" sx={{ lineHeight: '50px', paddingBottom: '40px', paddingTop: '20px' }}>
                                Donate
                            </Typography>
                            {/* <Typography fontSize="18px" fontWeight="300">
            This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received                        
            </Typography>
            <Typography fontSize="18px" fontWeight="300">
            At the very least, please share this web page with anyone you think may be interested in reading
                        </Typography> */}
                            <Typography fontSize="20px" fontWeight="400">
                                Thanks in advance for your support! From my heart to yours,
                            </Typography>
                            <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
                                <Button
                                    variant="outlined"
                                    sx={{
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
                                    Donate to TwoPaths
                                </Button>
                            </Link>
                        </Box>
                        <Box className={styles.imgAbout} sx={{ width: '50vw', justifyContent: 'center', alignItems: 'center', display: 'flex', marginTop: '15px', marginLeft: '100px' }}>

                            <Image
                                src={about}
                                width={500}
                                height={500}
                                alt="Picture of the author"
                                quality={70}


                            />
                        </Box>
                    </Paper>

                    <Box sx={{ display: 'flex', marginTop: '50px', marginBottom: '50px' }}>
                        <Box sx={{ width: '40vw', justifyContent: 'center', display: 'flex', flexDirection: 'column', paddingLeft: '50px', paddingRight: '30px', alignItems: 'center' }}>
                            <Paper sx={{ borderRadius: '30px', overflow: 'hidden', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Image
                                    src={yoga}
                                    width={500}
                                    height={500}
                                    alt="Picture of the author"
                                    quality={70}


                                />
                            </Paper>
                            <Typography fontSize={22} sx={{ marginTop: '20px' }}>
                                In Rememberence of my mother
                            </Typography>
                            <Typography fontSize={22}>
                                “Wherever you are you will always be in our hearts”
                            </Typography>
                        </Box>
                        <Box sx={{ width: '60vw', paddingRight: '50px', paddingLeft: '50px' }}>
                            <Paper elevation={9} sx={{ display: 'flex', flexDirection: 'column', padding: '30px', borderRadius: '30px', justifyContent: 'center', alignItems: 'center' }}>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px', paddingTop: '20px' }}>
                                    This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received
                                </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    At the very least, please share this web page with anyone you think may be interested in reading            </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    Thanks in advance for your support! From my heart to yours,
                                </Typography>
                                <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            borderRadius: "50px",
                                            color: "white",
                                            textTransform: "none",
                                            fontWeight: "300",
                                            fontSize: "15px",
                                            // marginRight: "50px",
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
                                        Donate
                                    </Button>
                                </Link>
                            </Paper>
                        </Box>
                    </Box>
                </Box>
            </Box>

            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            <Box sx={{ display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center' }}>
                    <Paper
                        sx={{
                            height: "95vh",
                            width: "97vw",
                            borderRadius: "30px",
                            background: "#e6ffe6",
                            marginTop: "-7vh",
                            display: 'flex',
                        }}
                    >
                        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
                        <Box
                            sx={{
                                // width: '50vw',
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "95vh",
                                flexDirection: "column",

                                // paddingLeft: "80px",
                                // paddingRight: "120px",
                                //   position: "absolute",
                            }}
                        >
                            {/* <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Success
            </Typography> */}
                            <Typography align = 'center' fontSize="81px" fontWeight="700" color="rgb(8,51,57)" sx={{ lineHeight: '50px', paddingBottom: '40px', paddingTop: '20px' }}>
                                Donate
                            </Typography>
                            {/* <Typography fontSize="18px" fontWeight="300">
            This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received                        
            </Typography>
            <Typography fontSize="18px" fontWeight="300">
            At the very least, please share this web page with anyone you think may be interested in reading
                        </Typography> */}
                            <Typography align = 'center' fontSize="20px" fontWeight="400">
                                Thanks in advance for your support! From my heart to yours,
                            </Typography>
                            <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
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
                                        "&:hover": {
                                            backgroundColor: "rgb(8,51,57)",
                                            color: "white",
                                            boxShadow: "8.0px 16.0px 16.0px hsl(0deg 0% 0% / 0.25)",
                                            marginTop: "20px",
                                            fontSize: "18px",
                                        },
                                    }}
                                >
                                    Donate to TwoPaths
                                </Button>
                            </Link>
                        </Box>
                        {/* <Box className={styles.imgAbout} sx={{ width: '50vw', justifyContent: 'center', alignItems: 'center', display: 'flex', marginTop: '15px', marginLeft: '100px' }}>

                            <Image
                                src={about}
                                width={500}
                                height={500}
                                alt="Picture of the author"
                                quality={70}


                            />
                        </Box> */}
                    </Paper>

                    <Box sx={{ display: 'flex', flexDirection: 'column', marginTop: '30px', marginBottom: '50px' }}>
                       
                        <Box sx={{padding: '10px' }}>
                            <Paper elevation={9} sx={{ display: 'flex', flexDirection: 'column', padding: '30px', borderRadius: '30px', justifyContent: 'center', alignItems: 'center' }}>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px', paddingTop: '20px' }}>
                                    This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received
                                </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    At the very least, please share this web page with anyone you think may be interested in reading            </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    Thanks in advance for your support! From my heart to yours,
                                </Typography>
                                <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            borderRadius: "50px",
                                            color: "white",
                                            textTransform: "none",
                                            fontWeight: "300",
                                            fontSize: "15px",
                                            // marginRight: "50px",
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
                                        Donate
                                    </Button>
                                </Link>
                            </Paper>
                        </Box>
                        <Box sx={{justifyContent: 'center', display: 'flex', flexDirection: 'column', paddingLeft: '50px', paddingRight: '30px', alignItems: 'center', marginTop: '20px' }}>
                            <Paper sx={{ borderRadius: '30px', overflow: 'hidden', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Image
                                    src={yoga}
                                    width={500}
                                    height={500}
                                    alt="Picture of the author"
                                    quality={70}


                                />
                            </Paper>
                            <Typography fontSize={22} sx={{ marginTop: '20px' }}>
                                In Rememberence of my mother
                            </Typography>
                            <Typography align = 'center' fontSize={22}>
                                “Wherever you are you will always be in our hearts”
                            </Typography>
                        </Box>
                    </Box>
                </Box>

            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
            <Box sx={{ display: "flex", justifyContent: "center", flexDirection: 'column', alignItems: 'center' }}>
                    <Paper
                        sx={{
                            height: "95vh",
                            width: "97vw",
                            borderRadius: "30px",
                            background: "#e6ffe6",
                            marginTop: "-7vh",
                            display: 'flex',
                        }}
                    >
                        {/* <Typography fontSize={22} fontWeight={900}>
        Humanli
      </Typography> */}
                        <Box
                            sx={{
                                width: '50vw',
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "flex-start",
                                height: "95vh",
                                flexDirection: "column",

                                paddingLeft: "80px",
                                // paddingRight: "120px",
                                //   position: "absolute",
                            }}
                        >
                            {/* <Typography fontSize="40px" fontWeight="300" color="rgb(8,51,57)">
              Success
            </Typography> */}
                            <Typography fontSize="81px" fontWeight="700" color="rgb(8,51,57)" sx={{ lineHeight: '50px', paddingBottom: '40px', paddingTop: '20px' }}>
                                Donate
                            </Typography>
                            {/* <Typography fontSize="18px" fontWeight="300">
            This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received                        
            </Typography>
            <Typography fontSize="18px" fontWeight="300">
            At the very least, please share this web page with anyone you think may be interested in reading
                        </Typography> */}
                            <Typography fontSize="20px" fontWeight="400">
                                Thanks in advance for your support! From my heart to yours,
                            </Typography>
                            <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
                                <Button
                                    variant="outlined"
                                    sx={{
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
                                    Donate to TwoPaths
                                </Button>
                            </Link>
                        </Box>
                        <Box className={styles.imgAbout} sx={{ width: '50vw', justifyContent: 'center', alignItems: 'center', display: 'flex', marginTop: '15px', marginLeft: '100px' }}>

                            <Image
                                src={about}
                                width={500}
                                height={500}
                                alt="Picture of the author"
                                quality={70}


                            />
                        </Box>
                    </Paper>

                    <Box sx={{ display: 'flex', marginTop: '50px', marginBottom: '50px' }}>
                        <Box sx={{ width: '40vw', justifyContent: 'center', display: 'flex', flexDirection: 'column', paddingLeft: '50px', paddingRight: '30px', alignItems: 'center' }}>
                            <Paper sx={{ borderRadius: '30px', overflow: 'hidden', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Image
                                    src={yoga}
                                    width={500}
                                    height={500}
                                    alt="Picture of the author"
                                    quality={70}


                                />
                            </Paper>
                            <Typography fontSize={22} sx={{ marginTop: '20px' }}>
                                In Rememberence of my mother
                            </Typography>
                            <Typography fontSize={22}>
                                “Wherever you are you will always be in our hearts”
                            </Typography>
                        </Box>
                        <Box sx={{ width: '60vw', paddingRight: '50px', paddingLeft: '50px' }}>
                            <Paper elevation={9} sx={{ display: 'flex', flexDirection: 'column', padding: '30px', borderRadius: '30px', justifyContent: 'center', alignItems: 'center' }}>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px', paddingTop: '20px' }}>
                                    This is a member supported site. You tip your favorite bartender, right? How about a buck... $2... $3... $5... $10... what ever YOU feel its worth, every time you feel I have given you a good tip, new knowledge or helpful insight. Please feel free to donate any amount you think is equal to the value you received
                                </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    At the very least, please share this web page with anyone you think may be interested in reading            </Typography>
                                <Typography align='center' fontSize={20} fontWeight={400} sx={{ lineHeight: '30px' }}>
                                    Thanks in advance for your support! From my heart to yours,
                                </Typography>
                                <Link href='https://www.paypal.com/donate/?hosted_button_id=CB9KEBKCMJFT2'>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            borderRadius: "50px",
                                            color: "white",
                                            textTransform: "none",
                                            fontWeight: "300",
                                            fontSize: "15px",
                                            // marginRight: "50px",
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
                                        Donate
                                    </Button>
                                </Link>
                            </Paper>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
