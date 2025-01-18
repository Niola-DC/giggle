import React, { useState } from 'react';
import payskul from '../assets/LogoTopTab.jpg';
import main from '../assets/image1.png'
import '../App.css';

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
import WhyUs from '@mui/icons-material/QuestionMarkOutlined';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import DownloadIcon from '@mui/icons-material/Download';
import Main from './Main';

function Home() {

  const [openMenu, setOpenMenu] = useState(false);
  const menuOptions =[
      {
          text: 'Products',
          icon:<ProductIcon/>
      },
      {
          text: 'Why PaySkul',
          icon:<WhyUs/>
      },
      {
          text: 'About Us',
          icon:<InfoIcon/>
      },
      {
          text: 'Contact',
          icon:<PhoneRoundedIcon/>
      },
      {
          text: 'Download',
          icon: <DownloadIcon/>
      }

  ]

  return (
    <section className='app'>
      <div className='header-container'>
      <header className="header">
      <img src={payskul} alt="Payskul Logo" className="logo" />

        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#why-payskul">Why PaySkul</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="download-button">Download Now</button>
        <div className="navbar-menu-container">
                        <HiOutlineBars3 className='drawer-right' onClick={() => setOpenMenu(true)} />
                    </div>
                    <Drawer  open={openMenu} onClos={() => setOpenMenu(false)}
                        anchor="right" >
                        <Box sx={{width: 250}}
                            role='presentation'
                            onClick={() => setOpenMenu(false)}
                            onKeyDown={() => setOpenMenu(false)} >
                                
                                <List>
                        <HiOutlineBars3 className='drawer-right' onClick={() => setOpenMenu(true)} />
                        <ListItem></ListItem>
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
      </header>
      </div>
       {/* <Main /> */}
      <main className="main">
        <div className="box content">
          <h1>Get easy access to very flexible education loans</h1>
          <p>PaySkul provides affordable education loans with flexible repayment plan, tailored to empower students achieve their dreams without financial stress.</p>
          <button className="get-started-button">Get started now</button>
        </div>
        <div className="box image-container">
          <img src={main} alt="Mockup of PaySkul app" />
        </div>
      </main>
    </section>
  );
}

export default Home;