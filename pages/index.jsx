// import React, { useState, useRef, useEffect } from "react";
// import AdmissionForm from "../components/AdmissionForm";

// const videoSlides = [
//   {
//     src: "/videos/slide1.mp4",
//     title: "Welcome to Sanjeev Kumar Production House",
//     subtitle: "Training the next generation of creators & performers.",
//   },
//   {
//     src: "/videos/slide2.mp4",
//     title: "Professional Acting & Film Courses",
//     subtitle: "Learn from experienced industry mentors.",
//   },
//   {
//     src: "/videos/slide3.mp4",
//     title: "Create. Perform. Inspire.",
//     subtitle: "Start your creative journey today.",
//   },
// ];

// export default function HomePage() {
//   const [current, setCurrent] = useState(0);
//   const [muted, setMuted] = useState(true);
//   const videoRef = useRef(null);

//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.load();
//       videoRef.current.play();
//     }
//   }, [current]);

//   const next = () => setCurrent((prev) => (prev + 1) % videoSlides.length);
//   const prev = () =>
//     setCurrent((prev) => (prev - 1 + videoSlides.length) % videoSlides.length);

//   return (
//     <div>

//       {/* FULL-SCREEN VIDEO HERO SECTION */}
//       <div className="video-bg">

//         {/* VIDEO */}
//         <video ref={videoRef} autoPlay loop muted={muted} className="bg-video">
//           <source src={videoSlides[current].src} type="video/mp4" />
//         </video>

//         {/* DARK OVERLAY */}
//         <div className="video-overlay-filter"></div>

//         {/* TEXT CONTENT */}
//         <div className="video-text">
//           <h1>{videoSlides[current].title}</h1>
//           <p>{videoSlides[current].subtitle}</p>
//         </div>

//         {/* SLIDER ARROWS */}
//         <button className="arrow left" onClick={prev}>
//           ❮
//         </button>
//         <button className="arrow right" onClick={next}>
//           ❯
//         </button>

//         {/* MUTE BUTTON */}
//         <button className="mute-btn" onClick={() => setMuted(!muted)}>
//           {muted ? "🔇 Unmute" : "🔊 Mute"}
//         </button>
//       </div>

//       {/* ADMISSION FORM BELOW HERO */}
//       <div className="main-container">
//         <AdmissionForm />
//       </div>
//     </div>
//   );
// }

"use client";
import React, { useState, useRef, useEffect } from "react";
import AdmissionForm from "../components/AdmissionForm";

const videoSlides = [
  {
    src: "/videos/slide1.mp4",
    title: "Welcome to Sanjeev Kumar Production House",
    subtitle: "Training the next generation of creators & performers.",
  },
  {
    src: "/videos/slide2.mp4",
    title: "Professional Acting & Film Courses",
    subtitle: "Learn from experienced industry mentors.",
  },
  {
    src: "/videos/slide3.mp4",
    title: "Create. Perform. Inspire.",
    subtitle: "Start your creative journey today.",
  },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;          // Required for autoplay
      videoRef.current.load();

      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // For browsers blocking autoplay → keep muted + try again
          videoRef.current.muted = true;
          videoRef.current.play();
        });
      }

      setPlaying(true);
    }
  }, [current]);

  const next = () => setCurrent((prev) => (prev + 1) % videoSlides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + videoSlides.length) % videoSlides.length);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  return (
    <div>
      {/* FULL VIDEO BACKGROUND */}
      <div className="video-bg">
        
        {/* VIDEO ELEMENT */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={muted}
          playsInline
          className="bg-video"
        >
          <source src={videoSlides[current].src} type="video/mp4" />
        </video>

        {/* DARK OVERLAY */}
        <div className="video-overlay-filter"></div>

        {/* TEXT */}
        <div className="video-text">
          <h1>{videoSlides[current].title}</h1>
          <p>{videoSlides[current].subtitle}</p>
        </div>

        {/* SLIDER ARROWS */}
        <button className="arrow left" onClick={prev}>❮</button>
        <button className="arrow right" onClick={next}>❯</button>

        {/* VIDEO CONTROL BUTTONS */}
        <div className="video-controls">
          <button className="control-btn" onClick={togglePlay}>
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>

          <button className="control-btn" onClick={toggleMute}>
            {muted ? "🔇 Unmute" : "🔊 Mute"}
          </button>
        </div>
      </div>

      {/* FORM SECTION */}
      <div className="main-container">
        <AdmissionForm />
      </div>
    </div>
  );
}
