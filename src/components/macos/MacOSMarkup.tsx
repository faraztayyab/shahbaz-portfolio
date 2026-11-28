"use client";

import { MenuBar } from "./sections/MenuBar";
import { Island } from "./sections/Island";
import { NotesHost } from "./sections/NotesHost";
import { GridOverlay } from "./sections/GridOverlay";
import { Hero } from "./sections/Hero";
import { Work } from "./sections/Work";
import { Principles } from "./sections/Principles";
import { Playground } from "./sections/Playground";
import { About } from "./sections/About";
import { Stack } from "./sections/Stack";
import { Notes } from "./sections/Notes";
import { Contact } from "./sections/Contact";
import { FooterBar } from "./sections/FooterBar";
import { WindowLayer } from "./sections/WindowLayer";
import { Spotlight } from "./sections/Spotlight";
import { ContextMenu } from "./sections/ContextMenu";
import { MacOSChrome } from "./MacOSChrome";

/** Composed kit markup. Ids/classes must stay stable for the runtime. */
export function MacOSMarkup() {
  return (
    <>
      <MacOSChrome />
      <MenuBar />
      <Island />
      <NotesHost />
      <GridOverlay />
      <main>
        <Hero />
        <Work />
        <Principles />
        <Playground />
        <About />
        <Stack />
        <Notes />
        <Contact />
      </main>
      <FooterBar />
      <WindowLayer />
      <Spotlight />
      <ContextMenu />
    </>
  );
}
