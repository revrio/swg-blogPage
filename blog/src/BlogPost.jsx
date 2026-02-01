// BlogPost.jsx
import React, { useState } from "react";
import Navbar from "./Navbar";
import "./BlogPost.css";

/**
 * BlogPost
 * Props
 *   post  – the full blog-post data object (see dummyData.js)
 */
export default function BlogPost({ post }) {
  if (!post) return null;

  // ── category → pill colour map ──
  const categoryColor = {
    Core:     { bg: "#1a3c5e", text: "#fff" },
    Software: { bg: "#2e7d32", text: "#fff" },
    Product:  { bg: "#1565c0", text: "#fff" },
    Consult:  { bg: "#6a1b9a", text: "#fff" },
    Data:     { bg: "#e65100", text: "#fff" },
    Finance:  { bg: "#00838f", text: "#fff" },
  };
  const pill = categoryColor[post.category] || categoryColor.Core;

  // ── logo image: try URL, fall back to text mark ──
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="bp-page">
      {/* ─── Top Navigation ─── */}
      <Navbar />

      {/* ─── Company Logo Banner (replaces hero) ─── */}
      <header className="bp-company-banner">
        <div className="bp-company-banner__inner">
          {/* Logo */}
          <div className="bp-company-banner__logo-wrap">
            {post.companyLogo && !logoFailed ? (
              <img
                className="bp-company-banner__logo"
                src={post.companyLogo}
                alt={`${post.company} logo`}
                onError={() => setLogoFailed(true)}
              />
            ) : (
              /* Fallback: stylised text mark */
              <span className="bp-company-banner__logo-fallback">{post.company}</span>
            )}
          </div>

          {/* Category pill */}
          <span
            className="bp-company-banner__pill"
            style={{ background: pill.bg, color: pill.text }}
          >
            {post.category}
          </span>
        </div>
      </header>

      {/* ─── Main Content Column ─── */}
      <main className="bp-main">

        {/* ── Title + Meta ── */}
        <section className="bp-meta">
          <h1 className="bp-meta__title">{post.company}</h1>
          <p className="bp-meta__subtitle">{post.jobProfile}</p>

          <div className="bp-meta__ribbon">
            <span className="bp-meta__tag">
              <svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M8 4v4l3 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              {post.type}
            </span>
            <span className="bp-meta__tag">
              <svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="3" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M1 7h14" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
              {post.roleOffered}
            </span>
          </div>

          <ul className="bp-meta__details">
            <li><strong>Department</strong> {post.department}</li>
            <li><strong>Author</strong> {post.author}</li>
            <li><strong>Published</strong> {post.date}</li>
          </ul>
        </section>

        {/* ── Author Photo ── */}
        <figure className="bp-author-photo">
          <img src={post.authorImage} alt={post.author} />
          <figcaption>{post.author} — {post.department}, IIT Kharagpur</figcaption>
        </figure>

        {/* ── Article Body ── */}
        <article
          className="bp-article"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* ── CV / Resume Image ── */}
        <section className="bp-cv">
          <h3 className="bp-cv__heading">Sample CV</h3>
          <p className="bp-cv__note">
            A well-structured CV is crucial during placement season. Below is the resume
            that was used to secure this role.
          </p>
          <figure className="bp-cv__figure">
            <img src={post.cvImage} alt="Sample CV" />
            <figcaption>Resume used during {post.company} placement drive – 2024</figcaption>
          </figure>
        </section>

        {/* ── Back Link ── */}
        <a href="#" className="bp-back">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back to all blogs
        </a>
      </main>
    </div>
  );
}