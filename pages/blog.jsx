"use client";
import React from "react";

const blogPosts = [
  {
    title: "How to Prepare for Your First Audition",
    date: "October 10, 2025",
    excerpt:
      "From warm-ups to script reading, here are simple steps to prepare for your first acting audition with confidence.",
    video1: "/videos/blog1a.mp4",
    video2: "/videos/blog1b.mp4",
  },
  {
    title: "5 Tips to Improve On-Camera Presence",
    date: "September 22, 2025",
    excerpt:
      "Learn how to use body language, voice control, and eye contact to look natural and confident on camera.",
    video1: "/videos/blog2a.mp4",
    video2: "/videos/blog2b.mp4",
  },
  {
    title: "Why Practical Training Matters in Film Production",
    date: "August 15, 2025",
    excerpt:
      "Hands-on experience with real sets, lights, and crews prepares you for real industry challenges.",
    video1: "/videos/blog3a.mp4",
    video2: "/videos/blog3b.mp4",
  },
];

const teamMembers = [
  {
    name: "Sanjeev Kumar",
    role: "Founder & Director",
    fields: ["Dancing", "Modeling", "Acting", "Grooming"],
    img: "/team1.png",
  },
  {
    name: "Urvii",
    role: "Grooming and Modeling",
    fields: ["Grooming", "Voice Training", "Camera Presence","Modeling"],
    img: "/team2.png",
  },
  {
    name: "Muskan",
    role: "Choreographer",
    fields: ["Dancing", "Freestyle", "Stage Training"],
    img: "/team3.png",
  },
  {
    name: "Aman Verma",
    role: "Camera & Editing Head",
    fields: ["Editing", "Photography", "Direction"],
    img: "/team4.png",
  },
];

export default function BlogPage() {
  return (
    <div className="page">

      {/* ------------------ BLOG SECTION ------------------ */}
      <section className="card">
        <h1 className="section-title">Blog</h1>
        <p className="section-subtitle">
          Insights, tips, and stories from the world of acting and production.
        </p>

        <div className="blog-list">
          {blogPosts.map((post, index) => (
            <article className="blog-card" key={index}>
              <h2>{post.title}</h2>
              <p className="blog-date">{post.date}</p>
              <p>{post.excerpt}</p>

              {/* VIDEO 1 */}
              <video className="blog-video" src={post.video1} controls />

              {/* VIDEO 2 */}
              <video className="blog-video" src={post.video2} controls />
            </article>
          ))}
        </div>
      </section>

      {/* ------------------ TEAM SECTION ------------------ */}
      <section className="card team-section">
        <h2 className="section-title">Our Team</h2>
        <p className="section-subtitle">
          Meet the experts who guide your training journey.
        </p>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="team-img-wrapper">
                <img src={member.img} alt={member.name} className="team-img" />
              </div>

              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>

              {/* FIELD TAGS */}
              <div className="field-tags">
                {member.fields.map((field, i) => (
                  <span className="tag" key={i}>{field}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
