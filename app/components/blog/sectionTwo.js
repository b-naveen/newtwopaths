import React from "react";
import { blogPosts } from "./data";
import { Box, Paper, Typography } from "@mui/material";
import Image from "next/image";
import blogimg1 from "/public/images/blog/lyme.webp";
import blogimg2 from "../../../../public/images/blog/lyme.webp";

function SectionTwo() {
  blogPosts.map((item) => console.log(item.imageurl));
  return (
    <Box sx={{ display: "flex", justifyContent: "center", height: "100vh", marginTop: '30px' }}>
      {blogPosts.map((post) => (
        <Paper
        key = {post.content1}
          elevation={9}
          sx={{
            borderRadius: '30px',
            width: "25vw",
            height: "78vh",
            margin: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            overflow: "hidden",
          }}
        >
          <Image
            height={300}
            width={220}
            src={post.imageurl.src}
            alt = "image"
            style={{
              width: "27vw",
              height: "230px",
              objectFit: "contain",
              marginTop: "-10px",
            }}
          />
          <Box sx={{ padding: "20px" }}>
            <Typography
              align="left"
              fontSize={22}
              fontWeight={700}
              color="rgb(8,51,57)"
              sx={{ lineHeight: "28px", paddingBottom: "20px" }}
            >
              {post.title}
            </Typography>
            <Typography fontWeight={300}>{post.content1.split("", 130)}</Typography>
            <Typography
              fontSize={18}
              fontWeight={600}
              color="rgb(8,51,57)"
              sx={{ marginTop: "10px" }}
            >
              Read More...
            </Typography>
            <Typography
              fontSize={14}
              fontWeight={300}
              sx={{ marginTop: "30px" }}
            >
              {post.author}   ,{post.date}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}

export default SectionTwo;
