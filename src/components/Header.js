import React, { useState } from "react";
import '../styles/HeaderSty.css';
import payskul from '../assets/LogoTopTab.jpg';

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

const Navbar = () => {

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

    return(
        <nav>
            <div className="nav-logo-container">
                {/* <h3>PAYSKUL</h3> */}
                <img src={payskul} alt="Payskul Logo" className="logo" />
            </div>
            <div className="navbar-links-container">
                <a href="#home">Products</a>
                <a href="#home">Why PaySkul</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>

                {/* <button className="download-btn">Download</button> */}
            </div>
            <button className="primary-button">Download</button>
            
            <div className="navbar-menu-container">
                <HiOutlineBars3 onClick={() => setOpenMenu(true)} />
            </div>
            <Drawer open={openMenu} onClose={() => setOpenMenu(false)}
                anchor="right" >
                <Box sx={{width: 250}}
                    role='presentation'
                    onClick={() => setOpenMenu(false)}
                    onKeyDown={() => setOpenMenu(false)} >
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
    );
}

export default Navbar;