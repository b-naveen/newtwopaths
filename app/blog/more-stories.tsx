import Link from "next/link";

import Avatar from "./avatar";
import CoverImage from "./cover-image";
import DateComponent from "./date";
import { urlForImage } from "@/sanity/lib/utils";

import { sanityFetch } from "@/sanity/lib/fetch";
import { moreq, moreStoriesQuery, postQuery } from "@/sanity/lib/queries";
import { Box, Grid2, Paper, Typography } from "@mui/material";
import Image from "next/image";

export default async function MoreStories(params: {
  skip: string;
  limit: number;
}) {
  const data = await sanityFetch({ query: moreStoriesQuery, params});
  // const data = await sanityFetch({ query: moreq, params});

  // console.log(data1)
  return (
    <>
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
      <Grid2 container sx = {{display: 'flex', justifyContent: 'center'}}>
        {data?.map((post:any) => {
          const { _id, title, slug, coverImage, excerpt, author, date } = post;
          return (
            <Link key = {_id} href={`/blog/posts/${slug}`} className="group mb-5 block">
            <Paper
            key = {_id}
              elevation={9}
              sx={{
                borderRadius: '30px',
                width: "25vw",
                height: "68vh",
                margin: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                overflow: "hidden",
              }}
            >
              <Image
                height={320}
                width={220}
                src={urlForImage(coverImage)?.height(1000).width(2000).url() as string}
                alt = "image"
                style={{
                  width: "27vw",
                  height: "230px",
                  objectFit: "contain",
                  marginTop: "-0px",
                }}
              />
              <Box sx={{ padding: "20px", display: 'flex', flexDirection: 'column', height: '70vh' }}>
                <Typography
                  align="left"
                  fontSize={22}
                  fontWeight={700}
                  color="rgb(8,51,57)"
                  sx={{ lineHeight: "28px", paddingBottom: "20px" }}
                >
                  {title}
                </Typography>
                <Typography fontWeight={300}>{excerpt}</Typography>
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
                  sx={{ marginTop: "30px", alignItems: 'flex-end' }}
                >
                  {author!.name} ,{date}
                </Typography>
              </Box>
            </Paper>
            </Link>
          );
        })}
      </Grid2>
      </Box>

      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
      <Grid2 container sx = {{display: 'flex', justifyContent: 'center'}}>
        {data?.map((post:any) => {
          const { _id, title, slug, coverImage, excerpt, author, date } = post;
          return (
            <Link key = {_id} href={`/blog/posts/${slug}`} className="group mb-5 block">
            <Paper
            key = {_id}
              elevation={9}
              sx={{
                borderRadius: '30px',
                // width: "25vw",
                // height: "68vh",
                margin: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                overflow: "hidden",
              }}
            >
              <Image
                height={320}
                width={500}
                src={urlForImage(coverImage)?.height(1000).width(2000).url() as string}
                alt = "image"
                style={{
                  // width: "27vw",
                  // height: "230px",
                  objectFit: "contain",
                  marginTop: "-0px",
                }}
              />
              <Box sx={{ padding: "20px", display: 'flex', flexDirection: 'column'}}>
                <Typography
                  align="left"
                  fontSize={22}
                  fontWeight={700}
                  color="rgb(8,51,57)"
                  sx={{ lineHeight: "28px", paddingBottom: "20px" }}
                >
                  {title}
                </Typography>
                <Typography fontWeight={300}>{excerpt}</Typography>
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
                  sx={{ marginTop: "30px", alignItems: 'flex-end' }}
                >
                  {author!.name} ,{date}
                </Typography>
              </Box>
            </Paper>
            </Link>
          );
        })}
      </Grid2>
      </Box>

      <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
      <Grid2 container sx = {{display: 'flex', justifyContent: 'center', marginTop: '50px'}}>
        {data?.map((post:any) => {
          const { _id, title, slug, coverImage, excerpt, author, date } = post;
          return (
            <Link key = {_id} href={`/blog/posts/${slug}`} className="group mb-5 block">
            <Paper
            key = {_id}
              elevation={9}
              sx={{
                borderRadius: '30px',
                width: "40vw",
                // height: "32vh",
                margin: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                overflow: "hidden",
              }}
            >
              <Image
                height={320}
                width={400}
                src={urlForImage(coverImage)?.height(1000).width(2000).url() as string}
                alt = "image"
                style={{
                  objectFit: "contain",
                  marginTop: "-0px",
                }}
              />
              <Box sx={{ padding: "20px", display: 'flex', flexDirection: 'column'}}>
                <Typography
                  align="left"
                  fontSize={22}
                  fontWeight={700}
                  color="rgb(8,51,57)"
                  sx={{ lineHeight: "28px", paddingBottom: "20px" }}
                >
                  {title}
                </Typography>
                <Typography fontWeight={300}>{excerpt}</Typography>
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
                  sx={{ marginTop: "30px", alignItems: 'flex-end' }}
                >
                  {author!.name} ,{date}
                </Typography>
              </Box>
            </Paper>
            </Link>
          );
        })}
      </Grid2>
      </Box>
      </Box>
    </>
  );
}

