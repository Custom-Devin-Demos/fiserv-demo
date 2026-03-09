import React from "react";
import { Grid, Paper, useTheme } from "@mui/material";
import { SxProps, Theme } from "@mui/material/styles";

interface BodyElementProps {
  children: React.ReactNode;
  xs?: number | boolean;
  sm?: number | boolean;
  md?: number | boolean;
  lg?: number | boolean;
  xl?: number | boolean;
  styleOverrides?: SxProps<Theme>;
}

// A grid item component used by all body / content pages in this project
export default function BodyElement(props: BodyElementProps) {
  const theme = useTheme();

  return (
    <Grid item xs={props.xs} sm={props.sm} md={props.md} lg={props.lg} xl={props.xl} sx={{...props.styleOverrides as object}}>
      <Paper
        sx={{
          p: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          '& .MuiLink-root': {
            color: theme.palette.primary.main
          },
          '& .MuiLink-root:hover': {
            color: theme.palette.primary.light
          },
        }}>
        {props.children}
      </Paper>
    </Grid>
  );
}
