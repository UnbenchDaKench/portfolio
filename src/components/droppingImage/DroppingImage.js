import { Box } from '@mui/material';
import React from 'react'
import { motion } from "framer-motion";

function DroppingImage({ image, alt = "" }) {
  return (
    <Box
      component={motion.div}
      whileHover={{ scale: 1.05, rotate: 2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      sx={{
        width: { xs: "16rem", sm: "18rem" },
        height: { xs: "20rem", sm: "24rem" },
        overflow: "hidden",
        borderRadius: "18%",
        border: "1px solid rgba(191, 161, 129, 0.35)",
      }}
    >
      <Box
        component={motion.img}
        src={image}
        alt={alt}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          borderRadius: "18%",
        }}
      />
    </Box>
  )
}

export default DroppingImage