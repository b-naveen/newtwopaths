import { Box, Typography } from '@mui/material'
import React from 'react'


function RefundPage() {
    return (
        <Box sx = {{marginTop: '10px', display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center', padding: '50px'}}>
            <Typography fontSize={28} fontWeight={700} sx = {{marginBottom: '10px'}}>
            REFUND POLICY
            </Typography>
            <Typography fontSize={18}>
                All service are non-refundable but we will be more than happy to schedule a corrective service free of charge.
            </Typography>
            <br></br>
            <Typography fontSize={18}>
            Please carefully review the product description and our terms of service before making a purchase. If you have any questions or concerns about the program, please contact us prior to making your purchase. Our customer support team will be happy to assist you.
            </Typography>
            <br></br>
            <Typography fontSize={18}>
            Our self-healing program is designed to provide valuable information and guidance to help you on your journey towards healing and wellness. While we are confident in the effectiveness of our program, we understand that it may not be suitable for everyone. Please keep in mind that individual results may vary and that we cannot guarantee specific outcomes.
            </Typography>
            <br></br>
            <Typography fontSize={18}>
            We ask that you give the program a fair chance and follow the guidelines provided before requesting a refund. Our program includes valuable information and resources that can help you achieve your goals, but it requires effort and dedication on your part. If you are not willing to make the necessary commitment, please reconsider your purchase.
            </Typography>
            <br></br>
            <Typography fontSize={18}>
            We appreciate your understanding and support of our non-refund policy. We believe that this policy protects both our customers and our business and ensures that we can continue to provide high-quality products and services to those who need them.
            </Typography>
            <br></br>
            <Typography fontSize={18}>
            Thank you for choosing our self-healing program and for respecting our non-refund policy. We appreciate your support and look forward to helping you achieve your wellness goals.
            </Typography>

        </Box>
    )
}

export default RefundPage
