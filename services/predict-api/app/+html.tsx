import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import React, { type PropsWithChildren } from 'react';

const sharedCss = `
  html { scroll-behavior: smooth; }
  body { background-color: #F4F7F0; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
  ::selection { background: #D7F47E; color: #061F18; }
  a { text-decoration: none; }
`;

export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="theme-color" content="#061F18" />
        <meta name="color-scheme" content="light" />
        <title>Crops Care — AI-assisted crop health screening</title>
        <meta
          name="description"
          content="Crops Care helps growers screen crop photos for likely plant-health conditions with an evidence-based confidence score, visible signs, lookalikes, and 53 practical field guides."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Crops Care" />
        <meta property="og:title" content="Crops Care — Spot problems early. Grow with confidence." />
        <meta
          property="og:description"
          content="AI-assisted crop health screening with clear evidence, confidence scores, and a curated library of 12 crops and 53 field guides."
        />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Crops Care — AI-assisted crop health screening" />
        <meta
          name="twitter:description"
          content="Snap a crop photo. See a likely match, confidence estimate, visible evidence, and lookalikes."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: sharedCss }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
