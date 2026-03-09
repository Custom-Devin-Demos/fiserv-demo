import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    green: Palette['primary'];
    red: Palette['primary'];
    menu: {
      background: string;
      text: string;
      line: string;
    };
  }

  interface PaletteOptions {
    green?: PaletteOptions['primary'];
    red?: PaletteOptions['primary'];
    menu?: {
      background: string;
      text: string;
      line: string;
    };
  }

  interface PaletteColor {
    translucent?: string;
  }

  interface SimplePaletteColorOptions {
    translucent?: string;
  }

  interface TypeBackground {
    line?: string;
  }
}
