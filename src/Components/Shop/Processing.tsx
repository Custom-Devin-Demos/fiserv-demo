import React from "react";
import Placeholder from "../Placeholder";
import { ResponsiveModal } from "../ResponsiveModal";

interface ProcessingProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  handleClose: () => void;
  animationState: string;
}

export default function Processing(props: ProcessingProps) {

  return (
    <ResponsiveModal 
      title={(null)} 
      content={<Placeholder />} 
      buttons={(null)} 
      open={props.open} 
      setOpen={props.setOpen} 
      animationState={props.animationState} />
  );
}
