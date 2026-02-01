// App.jsx  ──  entry point (wire-up for local dev / CodeSandbox)
import React from "react";
import BlogPost from "./BlogPost";
import blogPost from "./dummyData";

export default function App() {
  return <BlogPost post={blogPost} />;
}