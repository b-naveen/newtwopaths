import { defineQuery } from "next-sanity";
import type { Metadata, ResolvingMetadata } from "next";
import { type PortableTextBlock } from "next-sanity";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Avatar from "../../avatar";
import CoverImage from "../../cover-image";
import DateComponent from "../../date";
import MoreStories from "../../more-stories";
import PortableText from "../../portable-text";

import * as demo from "@/sanity/lib/demo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postQuery, settingsQuery } from "@/sanity/lib/queries";
import { resolveOpenGraphImage } from "@/sanity/lib/utils";
import { Box, Typography } from "@mui/material";

type Props = {
  params: { slug: string };
};

const postSlugs = defineQuery(
  `*[_type == "post" && defined(slug.current)]{"slug": slug.current}`,
);

export async function generateStaticParams() {
  return await sanityFetch({
    query: postSlugs,
    perspective: "published",
    stega: false,
  });
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const post = await sanityFetch({ query: postQuery, params, stega: false });
  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = resolveOpenGraphImage(post?.coverImage);

  return {
    authors: post?.author?.name ? [{ name: post?.author?.name }] : [],
    title: post?.title,
    description: post?.excerpt,
    openGraph: {
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
  } satisfies Metadata;
}

export default async function PostPage({ params }: Props) {
  const [post, settings] = await Promise.all([
    sanityFetch({ query: postQuery, params }),
    sanityFetch({ query: settingsQuery }),
  ]);

  if (!post?._id) {
    return notFound();
  }
  console.log(post.content)
  return (
    <Box>
    <Box sx={{ display: { xs: 'none', lg: 'block', xl: 'block' } }}>
    <div className="container mx-auto px-5">

      
      <article >
        <Typography fontSize={81} fontWeight={700} align = 'center' sx = {{marginTop: '100px', color : 'rgb(8,51,57)', lineHeight: '70px'}}>
          {post.title}
        </Typography>
        <Typography fontSize={18} fontWeight={700} sx = {{marginTop: '50px', marginBottom: '10px'}}>
          {post.author!.name}, <DateComponent dateString={post.date} />
        </Typography>
        <div className="mb-8 sm:mx-0 md:mb-16">
          <CoverImage image={post.coverImage} priority />
        </div>
       
        {post.content?.length && (
          <PortableText
            className="text-xl mx-auto max-w-4xl"
            value={post.content as PortableTextBlock[]}
          />
        )}
      </article>
      <aside>
        <hr className="border-accent-2 mb-24 mt-28" />
        <h2 className="mb-8 text-6xl font-bold leading-tight tracking-tighter md:text-7xl">
          Recent Stories
        </h2>
        <Suspense>
          <MoreStories skip={post._id} limit={3} />
        </Suspense>
      </aside>
    </div>
    </Box>

    <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
    {/* <div className="container mx-auto px-5"> */}

      <Box sx = {{padding: '20px'}}>
        <Typography fontSize={40} fontWeight={700} align = 'center' sx = {{marginTop: '100px', color : 'rgb(8,51,57)', lineHeight: '50px'}}>
          {post.title}
        </Typography>
        <Typography fontSize={18} fontWeight={700} sx = {{marginTop: '50px', marginBottom: '10px'}}>
          {post.author!.name}, <DateComponent dateString={post.date} />
        </Typography>
        <div className="mb-8 sm:mx-0 md:mb-16">
          <CoverImage image={post.coverImage} priority />
        </div>
       <Box sx = {{overflow: 'hidden'}}>
        {post.content?.length && (
          <PortableText
            className="text-xl mx-4 max-w-4xl word-wrap"
            value={post.content as PortableTextBlock[]}
          />
        )}
        </Box>
      <aside>
        <hr className="border-accent-2 mb-24 mt-28" />
        <h2 className="mb-8 text-5xl font-bold leading-tight tracking-tighter md:text-7xl">
          Recent Stories
        </h2>
        <Suspense>
          <MoreStories skip={post._id} limit={3} />
        </Suspense>
      </aside>
      </Box>
    {/* </div> */}
    </Box>

    <Box sx={{ display: { xs: 'none', sm: 'block', md: 'block', lg: 'none' } }}>
    <div className="container mx-auto px-5">

      
      <article >
        <Typography fontSize={60} fontWeight={700} align = 'center' sx = {{marginTop: '100px', color : 'rgb(8,51,57)', lineHeight: '70px'}}>
          {post.title}
        </Typography>
        <Typography fontSize={18} fontWeight={700} sx = {{marginTop: '50px', marginBottom: '10px'}}>
          {post.author!.name}, <DateComponent dateString={post.date} />
        </Typography>
        <div className="mb-8 sm:mx-0 md:mb-16">
          <CoverImage image={post.coverImage} priority />
        </div>
       
        {post.content?.length && (
          <PortableText
            className="text-xl mx-auto max-w-4xl"
            value={post.content as PortableTextBlock[]}
          />
        )}
      </article>
      <aside>
        <hr className="border-accent-2 mb-24 mt-28" />
        <h2 className="mb-8 text-6xl font-bold leading-tight tracking-tighter md:text-7xl">
          Recent Stories
        </h2>
        <Suspense>
          <MoreStories skip={post._id} limit={3} />
        </Suspense>
      </aside>
    </div>
    </Box>
    </Box>
  );
}
