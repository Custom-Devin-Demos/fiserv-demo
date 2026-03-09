import React from "react";
import { Box } from "@mui/material";

interface CenteredBoxProps {
  children: React.ReactNode;
}

export function CenteredBox(props: CenteredBoxProps) {
  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%', minHeight: '180px'}}>
      <Box sx={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', width: '100%', textAlign: 'center'}}>
        {props.children}
      </Box>
    </Box>
  );
}
