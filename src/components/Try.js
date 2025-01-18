import React, { useState } from "react";
import '../styles/Try.css';
import { HiOutlineBars3 } from 'react-icons/hi2';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import ProductIcon from '@mui/icons-material/BookOnlineRounded';
import InfoIcon from '@mui/icons-material/Info';
import WhyUsIcon from '@mui/icons-material/QuestionMarkOutlined';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import DownloadIcon from '@mui/icons-material/Download';

const Try = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const menuOptions = [
    { text: 'Products', icon: <ProductIcon /> },
    { text: 'Why PaySkul', icon: <WhyUsIcon /> },
    { text: 'About Us', icon: <InfoIcon /> },
    { text: 'Contact', icon: <PhoneRoundedIcon /> },
    { text: 'Download', icon: <DownloadIcon /> },
  ];

  return (
    <header className="header">
      <div className="logo">PAYSKUL</div>
      <nav className="nav">
        <div className="navbar-links-container">
          <a href="#products">Products</a>
          <a href="#why-payskul">Why PaySkul</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="download-button">Download Now</button>
        <div className="navbar-menu-container">
          <HiOutlineBars3 onClick={() => setOpenMenu(true)} />
        </div>
        <Drawer
          open={openMenu}
          onClose={() => setOpenMenu(false)}
          anchor="right"
        >
          <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={() => setOpenMenu(false)}
            onKeyDown={() => setOpenMenu(false)}
          >
            <List>
              {menuOptions.map((item) => (
                <ListItem key={item.text} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
      </nav>
    </header>
  );
};

export default Try;
