/**
 * App.jsx
 * Root component.
 * Manages active-avatar state and wires Nav <-> AvatarHorizontal.
 */
import { useState, useCallback } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Nav }               from "./components/Nav";
import { Hero }              from "./components/Hero";
import { AvatarHorizontal } from "./components/AvatarHorizontal";
import { Projects } from "./components/Projects";
import { MarqueeBanner } from "./components/MarqueeBanner";
import { Details } from "./components/Details";
import { TimelineContact } from "./components/TimelineContact";
import { AVATARS, DEFAULT_AVATAR } from "./config/avatars";

function App() {
  const [activeAvatarId, setActiveAvatarId] = useState(DEFAULT_AVATAR.id);

  // Fired by AvatarHorizontal on every scroll tick
  const handleActiveChange = useCallback((id) => {
    setActiveAvatarId(id);
  }, []);

  // Fired when user clicks a Nav tab — jumps to that avatar's slide.
  // FIX (BUG-002): the avatars section sits inside GSAP's pin-spacer, so
  // `offsetTop` returns ~0 and the scroll target was off by one hero height.
  // Ask ScrollTrigger for the real start/end scroll positions instead.
  const handleNavSelect = useCallback((id) => {
    setActiveAvatarId(id);
    const avatarSection = document.getElementById("avatars");
    if (!avatarSection) return;

    const st = ScrollTrigger.getAll().find((t) => t.trigger === avatarSection);

    // Reduced-motion fallback: no pin, slides are stacked vertically.
    if (!st) {
      document
        .querySelector(`[data-avatar="${id}"]`)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const idx      = AVATARS.findIndex((a) => a.id === id);
    const progress = idx / (AVATARS.length - 1);
    const target   = st.start + progress * (st.end - st.start);
    window.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  // Hero CTA
  const handleHeroScrollDown = useCallback(() => {
    document.getElementById("avatars")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <Nav activeId={activeAvatarId} onSelect={handleNavSelect} />
      <Hero onScrollDown={handleHeroScrollDown} />
      <AvatarHorizontal onActiveChange={handleActiveChange} />

      <Projects />
      <MarqueeBanner />
      <Details />
      <TimelineContact />
    </>
  );
}

export default App;
