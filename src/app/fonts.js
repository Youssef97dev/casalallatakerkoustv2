import localFont from "next/font/local";

export const aktivGrotesk = localFont({
  src: [
    {
      path: "./fonts/AktivGrotesk-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/AktivGrotesk-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/AktivGrotesk-Light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/AktivGrotesk-LightItalic.woff",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/AktivGrotesk-Thin.woff",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/AktivGrotesk-ThinItalic.woff",
      weight: "200",
      style: "italic",
    },
    {
      path: "./fonts/AktivGrotesk-Hairline.woff",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/AktivGrotesk-HairlineItalic.woff",
      weight: "100",
      style: "italic",
    },
  ],
  variable: "--font-aktiv",
  display: "swap",
});

export const canela = localFont({
  src: [
    {
      path: "./fonts/Canela-Thin.woff",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/Canela-ThinItalic.woff",
      weight: "100",
      style: "italic",
    },
  ],
  variable: "--font-canela",
  display: "swap",
});

export const lora = localFont({
  src: [
    {
      path: "./fonts/Lora-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Lora-Italic.woff",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-lora",
  display: "swap",
});

export const cormorantGaramond = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/CormorantGaramond-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const fontVariables = `${aktivGrotesk.variable} ${canela.variable} ${lora.variable} ${cormorantGaramond.variable}`;
