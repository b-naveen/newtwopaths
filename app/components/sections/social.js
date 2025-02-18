"use client"
import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

const drawerWidth = 240;

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  background: "transperent",
  boxSizing: "border-box",
}));

export default function HeaderSocial() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const isDesktop = useMediaQuery({
    query: "(min-width: 1224px)",
  });
  const isTablet = useMediaQuery({
    maxWidth: 1223,
    minWidth: 481,
  });
  const isMobile = useMediaQuery({
    maxWidth: 480,
  });

  return (
    <div>
      {isDesktop &&
    <Box sx={{ display: "flex", background: "transperent" }}>
      <CssBaseline />

      <Drawer
        variant="permanent"
        open={open}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
            border: "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          },
        }}
      >
        {/* <DrawerHeader> */}
        <a target="_blank" href="https://www.instagram.com/twolifepaths/" rel="noopener noreferrer">
          <Image src="/images/instagram.gif" height={60} width={60} />
        </a>
        <a target="_blank" href="https://www.facebook.com/twolifepaths/" rel="noopener noreferrer">
          <Image src="/images/facebook.gif" height={60} width={60} />
        </a>

        <a target="_blank" href="https://twitter.com/two_pathsjake" rel="noopener noreferrer">
          <Image src="/images/twitter.gif" height={60} width={60} />
        </a>
        <a target="_blank" href="https://www.youtube.com/@twopaths" rel="noopener noreferrer">
          <Image src="/images/youtube.gif" height={60} width={60}  />
        </a>
      </Drawer>
    </Box>
}
{isTablet &&
null
//   <Box sx={{ display: "flex", background: "transperent" }}>
//   <CssBaseline />

//   <Drawer
//     variant="permanent"
//     open={open}
//     PaperProps={{
//       sx: {
//         backgroundColor: "transparent",
//         border: "none",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//       },
//     }}
//   >
//     {/* <DrawerHeader> */}
//     <a target="_blank" href="https://www.instagram.com/twolifepaths/" rel="noopener noreferrer">
//       <Image src="/images/instagram.gif" height={60} width={60} />
//     </a>
//     <a target="_blank" href="https://www.facebook.com/twolifepaths" rel="noopener noreferrer">
//       <Image src="/images/facebook.gif" height={60} width={60} />
//     </a>

//     <a target="_blank" href="https://x.com/two_pathsjake" rel="noopener noreferrer">
//       <Image src="/images/twitter.gif" height={60} width={60} />
//     </a>
//     <a target="_blank" href="https://www.linkedin.com/in/twolifepaths/" rel="noopener noreferrer">
//       <Image src="/images/linkdin.gif" height={60} width={60} />
//     </a>
//   </Drawer>
// </Box>
}
{isMobile && 
null
}
    </div>
  );
}