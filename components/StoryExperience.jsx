"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  birthdayAge,
  featuredPhoto,
  finalLetter,
  littleThings,
  recipientName,
  storyPhotos,
  storyVideos,
} from "../src/data/story";

const storyMedia = [
  ...storyPhotos.map((src) => ({ type: "photo", src })),
  ...storyVideos.map((src) => ({ type: "video", src })),
];

const pageMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

const hearts = [
  { left: "7%", delay: 0, duration: 13, size: 15 },
  { left: "20%", delay: 4, duration: 16, size: 12 },
  { left: "34%", delay: 2, duration: 15, size: 17 },
  { left: "53%", delay: 6, duration: 18, size: 13 },
  { left: "71%", delay: 1, duration: 15, size: 16 },
  { left: "89%", delay: 5, duration: 17, size: 12 },
];

function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart, index) => (
        <motion.span
          key={index}
          className="floating-heart"
          style={{ left: heart.left, fontSize: heart.size }}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ y: "-12vh", opacity: [0, 0.6, 0.5, 0] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {index % 2 === 0 ? "♡" : "✦"}
        </motion.span>
      ))}
    </div>
  );
}

function LilyBloom({ className = "" }) {
  return (
    <motion.svg
      className={`lily-flower ${className}`}
      viewBox="0 0 120 150"
      role="img"
      aria-label="Lily flower"
      animate={{ rotate: [-1.5, 1.5, -1.5], y: [0, -3, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <g stroke="#c88f96" strokeWidth="1.25" strokeLinejoin="round">
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#fff8f6" />
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#f5dfe2" transform="rotate(60 60 77)" />
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#fff4f1" transform="rotate(120 60 77)" />
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#f7e5e6" transform="rotate(180 60 77)" />
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#fff8f6" transform="rotate(240 60 77)" />
        <path d="M60 77C40 61 38 32 60 9c22 23 20 52 0 68Z" fill="#f5dfe2" transform="rotate(300 60 77)" />
      </g>
      <path d="M60 77c-1 24 0 47 0 68" fill="none" stroke="#8c9a78" strokeWidth="2" />
      <path d="M59 125c-14-17-27-15-23-6 4 9 15 13 23 11" fill="#b9c6a9" stroke="#8c9a78" strokeWidth="1" />
      <path d="M61 136c13-17 25-16 21-7-4 8-13 12-21 10" fill="#c6d0b5" stroke="#8c9a78" strokeWidth="1" />
      <g fill="none" stroke="#bc9456" strokeLinecap="round" strokeWidth="1.4">
        <path d="M60 75 49 34" />
        <path d="M61 75 57 29" />
        <path d="M62 75 67 31" />
        <path d="M63 75 75 39" />
      </g>
      <g fill="#d2a85c">
        <circle cx="49" cy="33" r="2" />
        <circle cx="57" cy="28" r="2" />
        <circle cx="67" cy="30" r="2" />
        <circle cx="75" cy="38" r="2" />
      </g>
    </motion.svg>
  );
}

export default function StoryExperience() {
  const [scene, setScene] = useState("dark");
  const [isLit, setIsLit] = useState(false);
  const [isLighting, setIsLighting] = useState(false);
  const [isDoorOpening, setIsDoorOpening] = useState(false);
  const [isGiftOpening, setIsGiftOpening] = useState(false);
  const [activeMedia, setActiveMedia] = useState(null);
  const [openMemory, setOpenMemory] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicUrl, setMusicUrl] = useState("");
  const [musicName, setMusicName] = useState("");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState("");
  const musicInput = useRef(null);
  const audio = useRef(null);
  const photoViewerRef = useRef(null);
  const photoTriggerRef = useRef(null);
  const photoViewerOpen = activeMedia !== null;

  useEffect(() => {
    return () => {
      if (musicUrl) URL.revokeObjectURL(musicUrl);
    };
  }, [musicUrl]);

  useEffect(() => {
    if (!photoViewerOpen) {
      photoTriggerRef.current?.focus();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    photoViewerRef.current?.focus();

    const handleViewerKeys = (event) => {
      if (event.key === "Escape") {
        setActiveMedia(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveMedia((index) => Math.max(0, index - 1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveMedia((index) => Math.min(storyMedia.length - 1, index + 1));
      }
    };

    window.addEventListener("keydown", handleViewerKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleViewerKeys);
    };
  }, [photoViewerOpen]);

  const goTo = (nextScene) => {
    setScene(nextScene);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const turnOnLights = () => {
    if (isLighting) return;
    setIsLighting(true);
    setIsLit(true);
    window.setTimeout(() => goTo("reveal"), 1150);
  };

  const openDoor = () => {
    if (isDoorOpening) return;
    setIsDoorOpening(true);
    window.setTimeout(() => goTo("gift"), 1150);
  };

  const openGift = () => {
    if (isGiftOpening) return;
    setIsGiftOpening(true);
    window.setTimeout(() => goTo("birthday"), 850);
  };

  const handleMusicFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (musicUrl) URL.revokeObjectURL(musicUrl);
    setMusicUrl(URL.createObjectURL(file));
    setMusicName(file.name);
    setMusicPlaying(false);
    setMusicError("");
    event.target.value = "";
  };

  const toggleMusic = async () => {
    if (!musicUrl) {
      musicInput.current?.click();
      return;
    }

    if (!audio.current) return;

    if (musicPlaying) {
      audio.current.pause();
      setMusicPlaying(false);
      return;
    }

    try {
      await audio.current.play();
      setMusicPlaying(true);
      setMusicError("");
    } catch {
      setMusicPlaying(false);
      setMusicError("That audio file could not be played. Try choosing another one.");
    }
  };

  return (
    <div className={`experience min-h-screen ${isLit ? "experience--lit" : "experience--dark"}`}>
      {isLit && <FloatingHearts />}

      {isLit && (
        <div className="music-control">
          <input
            ref={musicInput}
            className="visually-hidden"
            type="file"
            accept="audio/*"
            onChange={handleMusicFile}
            aria-label="Choose a song from your device"
          />
          <audio
            ref={audio}
            src={musicUrl || undefined}
            loop
            preload="none"
            onPause={() => setMusicPlaying(false)}
          />
          <button className="music-button" type="button" onClick={toggleMusic}>
            <span aria-hidden="true">{musicPlaying ? "Ⅱ" : "♫"}</span>
            {musicUrl
              ? musicPlaying
                ? "Pause song"
                : "Play song"
              : "Add a song"}
          </button>
          {musicName && <span className="music-name">{musicName}</span>}
          {musicError && <p className="music-error">{musicError}</p>}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={scene}
          className={`scene min-h-screen scene--${scene} ${scene === "door" && isDoorOpening ? "scene--door-opening" : ""}`}
          initial={pageMotion.initial}
          animate={pageMotion.animate}
          exit={pageMotion.exit}
          transition={pageMotion.transition}
        >
          {scene === "dark" && (
            <section className="dark-beginning">
              <div className="dark-copy">
                <p className="eyebrow eyebrow--dark">A little surprise, just for you</p>
                <h1>Hey, beautiful... <span>♡</span></h1>
                <p>I have something for you.</p>
                <p>But first, can you turn on the lights?</p>
              </div>

              <button
                className={`hanging-light ${isLighting ? "hanging-light--on" : ""}`}
                type="button"
                onClick={turnOnLights}
                aria-label="Turn on the light"
                disabled={isLighting}
              >
                <span className="light-cord" />
                <span className="light-fixture">
                  <span className="bulb-glass" />
                  <span className="bulb-base" />
                </span>
                <span className="light-hint">tap the light</span>
              </button>
              <span className="dark-footnote">Made for you, with love</span>
            </section>
          )}

          {scene === "reveal" && (
            <section className="reveal-screen content-width">
              <LilyBloom className="lily-ornament lily-ornament--reveal" />
              <p className="eyebrow">A softer kind of magic</p>
              <div className="reveal-mark" aria-hidden="true">✦</div>
              <h1>
                Now that there&apos;s light...
                <span>Let&apos;s make this moment a little more special.</span>
              </h1>
              <button className="primary-button" type="button" onClick={() => goTo("door")}>
                Let&apos;s Begin <span aria-hidden="true">♡</span>
              </button>
            </section>
          )}

          {scene === "door" && (
            <section className="door-screen content-width">
              <p className="eyebrow">A door to our story</p>
              <h1>There&apos;s a little more waiting for you.</h1>
              <p>Open the door to discover your next surprise.</p>
              <motion.button
                className={`door-entry door-entry--pink ${isDoorOpening ? "door-entry--opening" : ""}`}
                type="button"
                onClick={openDoor}
                aria-label="Open the door to the next chapter"
                disabled={isDoorOpening}
                whileHover={isDoorOpening ? undefined : { y: -4 }}
                whileTap={isDoorOpening ? undefined : { scale: 0.98 }}
              >
                <span className="door-glow" aria-hidden="true" />
                <motion.span
                  className="door-art-frame"
                  animate={isDoorOpening ? { rotateY: -67, x: -18 } : { rotateY: 0, x: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src="/door.svg" alt="" width={150} height={247} priority />
                </motion.span>
                <span className="door-hint">{isDoorOpening ? "Come on in" : "Open the door"}</span>
              </motion.button>
            </section>
          )}

          {scene === "gift" && (
            <section className="gift-screen content-width">
              <p className="eyebrow">A little surprise, wrapped with love</p>
              <h1>Something special is waiting inside.</h1>
              <p>Open your gift when you&apos;re ready.</p>
              <motion.button
                className={`gift-button ${isGiftOpening ? "gift-button--opening" : ""}`}
                type="button"
                onClick={openGift}
                aria-label="Open your birthday gift"
                disabled={isGiftOpening}
                whileHover={isGiftOpening ? undefined : { y: -5 }}
                whileTap={isGiftOpening ? undefined : { scale: 0.98 }}
              >
                <span className="gift-graphic">
                  <motion.span
                    className="gift-lid"
                    animate={isGiftOpening ? { y: -48, rotate: -13 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="gift-ribbon" />
                    <span className="gift-bow" />
                  </motion.span>
                  <span className="gift-box">
                    <span className="gift-ribbon" />
                  </span>
                </span>
                <span className="gift-hint">{isGiftOpening ? "A little magic..." : "Open your gift"}</span>
              </motion.button>
            </section>
          )}

          {scene === "birthday" && (
            <section className="birthday-screen content-width">
              <p className="eyebrow">Today, and every little thing about you</p>
              <figure className="featured-photo">
                <div className="featured-photo-frame">
                  <Image
                    src={featuredPhoto}
                    alt={`A special photo of ${recipientName}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 140px, 180px"
                    className="memory-photo"
                  />
                </div>
                <figcaption>A favorite photo</figcaption>
              </figure>
              <motion.div
                className="birthday-visual"
                aria-hidden="true"
              >
                <motion.span
                  className="birthday-balloon birthday-balloon--left"
                  animate={{ y: [0, -9, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src="/decorations/balloon-left.svg" alt="" fill sizes="80px" />
                </motion.span>
                <LilyBloom className="lily-ornament lily-ornament--cake" />
                <motion.span
                  className="birthday-cake"
                  animate={{ y: [0, -9, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src="/decorations/cake.svg" alt="" fill sizes="180px" />
                </motion.span>
                <LilyBloom className="lily-ornament lily-ornament--cake" />
                <motion.span
                  className="birthday-balloon birthday-balloon--right"
                  animate={{ y: [0, -11, 0], rotate: [2, -2, 2] }}
                  transition={{ duration: 4.8, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src="/decorations/balloon-right.svg" alt="" fill sizes="80px" />
                </motion.span>
              </motion.div>
              <h1>Happy {birthdayAge} Birthday, {recipientName}!</h1>
              <span className="birthday-heart" aria-hidden="true">♡</span>
              <div className="birthday-copy">
                <p>My beautiful girl, today is all about you.</p>
                <p>
                  Your smile, your little habits, your cute expressions, your laughter,
                  and all those tiny things that made ordinary moments feel extraordinary.
                </p>
                <p>
                  I don&apos;t know how to put every feeling into words, but I wanted to
                  create something special for you.
                </p>
                <p>Something that takes you back to a few beautiful moments we shared.</p>
              </div>
              <button className="primary-button" type="button" onClick={() => goTo("timeline")}>
                Walk through our story <span aria-hidden="true">↗</span>
              </button>
            </section>
          )}

          {scene === "timeline" && (
            <section className="timeline-screen content-width">
              <header className="section-heading">
                <p className="eyebrow">August to December · our story in photographs</p>
                <h1>Little pieces of us</h1>
                <p>Every photo holds a feeling. Tap one to keep the moment close.</p>
              </header>

              <div className="memory-wall" aria-label="Memory scrapbook">
                {storyMedia.map((memory, index) => (
                  <motion.button
                    key={memory.src}
                    className={`memory-tile memory-tile--tilt-${index % 4} ${index === 0 ? "memory-tile--featured" : ""} ${memory.type === "video" ? "memory-tile--video" : ""}`}
                    type="button"
                    aria-label={`${memory.type === "video" ? "Open video" : "Open photo"} ${index + 1} of ${storyMedia.length}`}
                    onClick={(event) => {
                      photoTriggerRef.current = event.currentTarget;
                      setActiveMedia(index);
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.045 }}
                    whileHover={{ y: -7, rotate: 0, scale: 1.025 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="memory-tile__image">
                      {memory.type === "photo" ? (
                        <Image
                          src={memory.src}
                          alt=""
                          fill
                          sizes="(max-width: 600px) 46vw, (max-width: 900px) 30vw, 23vw"
                          priority={index < 2}
                          className="memory-tile__photo"
                        />
                      ) : (
                        <span className="memory-tile__video-prompt" aria-hidden="true">
                          <span className="memory-tile__play">▶</span>
                          <span>Watch a little memory</span>
                        </span>
                      )}
                    </span>
                    <span className="memory-tile__caption">
                      <span>{memory.type === "video" ? "A moving memory" : "A little moment"}</span>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="memory-tile__sparkle" aria-hidden="true">✦</span>
                  </motion.button>
                ))}
              </div>

              <p className="memory-wall-note">
                <span aria-hidden="true">♡</span>
                {storyMedia.length} little moments, one story
                <span aria-hidden="true">♡</span>
              </p>

              <div className="timeline-actions">
                <button
                  className="text-button"
                  type="button"
                  onClick={() => goTo("birthday")}
                >
                  <span aria-hidden="true">←</span> Back to the birthday wish
                </button>
                <button
                  className="primary-button primary-button--small"
                  type="button"
                  onClick={() => goTo("little-things")}
                >
                  Little things I adore
                  <span aria-hidden="true">→</span>
                </button>
              </div>

            </section>
          )}

          {scene === "little-things" && (
            <section className="little-things-screen content-width">
              <LilyBloom className="lily-ornament lily-ornament--memories" />
              <header className="section-heading">
                <p className="eyebrow">The details that feel like you</p>
                <h1>The little things I remember</h1>
                <p>Tap a card. Some things deserve to be said out loud.</p>
              </header>

              <div className="little-grid">
                {littleThings.map((item, index) => {
                  const isOpen = openMemory === index;
                  return (
                    <motion.button
                      key={item.title}
                      className={`little-card ${isOpen ? "little-card--open" : ""}`}
                      type="button"
                      onClick={() => setOpenMemory(isOpen ? null : index)}
                      whileHover={{ y: -4 }}
                      aria-expanded={isOpen}
                    >
                      <span className="little-card-number">0{index + 1}</span>
                      <span className="little-card-heart" aria-hidden="true">{isOpen ? "♥" : "♡"}</span>
                      <span className="little-card-title">{item.title}</span>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.span
                            className="little-card-note"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            {item.note}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <span className="little-card-hint">{isOpen ? "close" : "reveal"}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="center-actions">
                <button className="text-button" type="button" onClick={() => goTo("timeline")}>
                  <span aria-hidden="true">←</span> Back to our chapters
                </button>
                <button className="primary-button" type="button" onClick={() => goTo("letter")}>
                  One last thing <span aria-hidden="true">♡</span>
                </button>
              </div>
            </section>
          )}

          {scene === "letter" && (
            <section className="letter-screen content-width">
              <LilyBloom className="lily-ornament lily-ornament--letter" />
              <p className="eyebrow">A quiet moment, just for us</p>
              <h1>One last thing...</h1>
              <p className="letter-intro">There&apos;s something I wanted to tell you.</p>

              <div className={`letter-scene ${letterOpen ? "letter-scene--open" : ""}`}>
                <motion.button
                  className="envelope"
                  type="button"
                  onClick={() => setLetterOpen((open) => !open)}
                  aria-label={letterOpen ? "Close the letter" : "Open the letter"}
                  aria-expanded={letterOpen}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="envelope-paper" />
                  <motion.span
                    className="envelope-flap"
                    animate={{ rotateX: letterOpen ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: "easeInOut" }}
                  />
                  <span className="envelope-seal" aria-hidden="true">♡</span>
                  <span className="envelope-label">{letterOpen ? "Your letter" : "Open when you're ready"}</span>
                </motion.button>
              </div>

              <AnimatePresence>
                {letterOpen && (
                  <motion.article
                    className="letter-paper"
                    initial={{ opacity: 0, y: 22, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.55 }}
                  >
                    {finalLetter.length > 0 ? (
                      finalLetter.map((paragraph, index) => (
                        <motion.p
                          key={`${index}-${paragraph}`}
                          initial={{ opacity: 0, height: 0, y: 8 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          transition={{ delay: index * 0.7, duration: 0.55 }}
                        >
                          {paragraph}
                        </motion.p>
                      ))
                    ) : (
                      <motion.p
                        className="letter-placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35, duration: 0.8 }}
                      >
                        Your personal message will appear here. Add your own words to
                        <code> finalLetter </code> in <code>src/data/story.js</code>.
                      </motion.p>
                    )}
                  </motion.article>
                )}
              </AnimatePresence>

              <div className="center-actions">
                <button className="text-button" type="button" onClick={() => goTo("little-things")}>
                  <span aria-hidden="true">←</span> Back
                </button>
                {letterOpen && (
                  <button className="primary-button" type="button" onClick={() => goTo("goodbye")}>
                    Keep this moment <span aria-hidden="true">♡</span>
                  </button>
                )}
              </div>
            </section>
          )}

          {scene === "goodbye" && (
            <section className="goodbye-screen content-width">
              <p className="eyebrow">Until the next beautiful memory</p>
              <div className="goodbye-card">
                <LilyBloom className="goodbye-flower" />
                <p>Some moments become memories.</p>
                <p>Some people become a beautiful part of our lives.</p>
                <p>And some memories will always have a special place in our hearts.</p>
                <h1>Happy Birthday, Beautiful. <span>♡</span></h1>
                <p>
                  I hope life gives you every happiness, every smile, and everything your
                  heart wishes for.
                </p>
                <div className="final-heart" aria-hidden="true">♥</div>
                <p className="sign-off">With love, always. <span>♡</span></p>
              </div>
              <button className="text-button replay-button" type="button" onClick={() => goTo("birthday")}>
                Revisit the story <span aria-hidden="true">↺</span>
              </button>
              <p className="recipient-note">A little world made for {recipientName}.</p>
            </section>
          )}
        </motion.main>
      </AnimatePresence>

      <AnimatePresence>
        {activeMedia !== null && scene === "timeline" && (
          <motion.div
            className="photo-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${storyMedia[activeMedia].type === "video" ? "Video" : "Photo"} ${activeMedia + 1} of ${storyMedia.length}`}
            onClick={() => setActiveMedia(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              ref={photoViewerRef}
              className="photo-viewer__panel"
              tabIndex={-1}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="photo-viewer__close"
                type="button"
                onClick={() => setActiveMedia(null)}
                aria-label="Close memory"
              >
                ×
              </button>
              <div className="photo-viewer__image-area">
                <button
                  className="photo-viewer__arrow photo-viewer__arrow--previous"
                  type="button"
                  onClick={() => setActiveMedia((index) => Math.max(0, index - 1))}
                  disabled={activeMedia === 0}
                  aria-label="View previous memory"
                >
                  ←
                </button>
                <div className="photo-viewer__frame">
                  {storyMedia[activeMedia].type === "photo" ? (
                    <Image
                      src={storyMedia[activeMedia].src}
                      alt={`Memory ${activeMedia + 1}`}
                      fill
                      sizes="(max-width: 720px) 88vw, 760px"
                      className="photo-viewer__photo"
                    />
                  ) : (
                    <video
                      key={storyMedia[activeMedia].src}
                      className="photo-viewer__video"
                      controls
                      playsInline
                      preload="metadata"
                    >
                      <source src={storyMedia[activeMedia].src} type="video/mp4" />
                      Your browser does not support this video.
                    </video>
                  )}
                </div>
                <button
                  className="photo-viewer__arrow photo-viewer__arrow--next"
                  type="button"
                  onClick={() => setActiveMedia((index) => Math.min(storyMedia.length - 1, index + 1))}
                  disabled={activeMedia === storyMedia.length - 1}
                  aria-label="View next memory"
                >
                  →
                </button>
              </div>
              <div className="photo-viewer__caption">
                <p>{storyMedia[activeMedia].type === "video" ? "A moving memory" : "A moment to keep"}</p>
                <span>
                  {String(activeMedia + 1).padStart(2, "0")} / {String(storyMedia.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
