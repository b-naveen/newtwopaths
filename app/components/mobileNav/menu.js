"use client"
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import * as React from 'react';
import { useMediaQuery } from "react-responsive";
import MenuItems from './menuItems';

export default function SideBar() {
  const [state, setState] = React.useState({
    
    left: false,
    
  });

  const isDesktop = useMediaQuery({
    query: "(min-width: 1224px)",
  });
  const isTablet = useMediaQuery({ minWidth: 480, maxWidth: 1224 });
  const isMobile = useMediaQuery({
    query: "(max-width: 480px)",
  });

  let modalWidth;

 

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 200 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <MenuItems/>
    </Box>
  );

  const listTab = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250}}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <MenuItems/>
    </Box>
  );


  return (
    <div>
      {isTablet && 
      <React.Fragment key={'left'}>
      <MenuRoundedIcon onClick={toggleDrawer('left', true)}/>
      <SwipeableDrawer
        anchor={'left'}
        open={state['left']}
        onClose={toggleDrawer('left', false)}
        onOpen={toggleDrawer('left', true)}
      >
        {listTab('left')}
      </SwipeableDrawer>
    </React.Fragment>
      }
      {isMobile && 
       <React.Fragment key={'left'}>
       <MenuRoundedIcon onClick={toggleDrawer('left', true)}/>
       <SwipeableDrawer
         anchor={'left'}
         open={state['left']}
         onClose={toggleDrawer('left', false)}
         onOpen={toggleDrawer('left', true)}
       >
         {list('left')}
       </SwipeableDrawer>
     </React.Fragment>
      }
      
       
     
    </div>
  );
}