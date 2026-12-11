import React from 'react'
import { Box, IconButton } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { motion } from 'framer-motion';

const iconVariants = {
  hover: {
    scale: 1.2,
    rotate: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.5,
    },
  },
  tap: {
    scale: 0.9,
  },
};

function SocialIcons() {
  return (
    <Box 
      component={motion.div}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      sx={{
        display: 'flex',
      }}
    >
      <IconButton
        component={motion.a}
        href="https://github.com/unbenchdakench"
        target="_blank"
        rel="noopener noreferrer"
        variants={iconVariants}
        whileHover="hover"
        whileTap="tap"
        sx={{ color: "secondary.main" }}
        aria-label="GitHub"
      >
        <GitHubIcon />
      </IconButton>
      <IconButton
        component={motion.a}
        href="https://linkedin.com/in/abiodun-oladoyin"
        target="_blank"
        rel="noopener noreferrer"
        variants={iconVariants}
        whileHover="hover"
        whileTap="tap"
        sx={{ color: "secondary.main" }}
        aria-label="LinkedIn"
      >
        <LinkedInIcon />
      </IconButton>
    </Box>
  )
}

export default SocialIcons