import Image from "next/image";
import localFont from 'next/font/local'
import { Box, Paper, Typography } from "@mui/material";
import { redirect } from 'next/navigation'

export default function Healing() {
  return (
    <div >
      {redirect(`/recoveryPrograme`)}
    </div>
  );
}
