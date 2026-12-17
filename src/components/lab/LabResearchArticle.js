import React from 'react';
import { Link, useParams } from 'react-router-dom';
import '../../App.css';
import useSEO from '../../hooks/useSEO';
import generatedArticles from './researchPosts.generated.json';

const LabResearchArticle = () => {
  const { slug } = useParams();
  const post = generatedArticles.find((item) => item.slug === slug);

  useSEO({
    title: post ? `${post.title} | The Product Lab Research` : 'Article Not Found | The Product Lab',
    description: post ? post.summary : 'Research article not found.',
    image: post?.featuredImage ? `https://thosynpax.com${post.featuredImage}` : undefined,
  });

  if (!post) {
    return (
      <div className="store-page-wrapper">
        <div style={{ maxWidth: '820px', margin: '0 auto', padding: '9rem 5% 6rem 5%', fontFamily: "'Space Mono', monospace", color: '#111' }}>
          <Link to="/lab/research" className="lab-back-link">
            <i className="fas fa-arrow-left"></i> Back to Research
          </Link>
          <h1 style={{ fontSize: '2rem', marginTop: '2rem' }}>Article not found</h1>
          <p style={{ color: '#444', lineHeight: 1.6 }}>
            We could not find that research note. Return to the Research Library to browse all tracks.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="store-page-wrapper">
      <style>{`
        .research-article-shell {
          max-width: 860px;
          margin: 0 auto;
          padding: 8.5rem 5% 6rem 5%;
          font-family: 'Space Mono', monospace;
          color: #111;
        }
        .research-article-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.65rem;
          margin: 2rem 0 1.25rem 0;
          font-size: 0.85rem;
          color: #444;
        }
        .research-article-pill {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border: 1px solid #111;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #111;
          background: #fff;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .research-article-title {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.75rem, 3.8vw, 2.8rem);
          font-weight: 700;
          line-height: 1.18;
          color: #111;
          margin: 0 0 1.25rem 0;
        }
        .research-article-summary {
          font-size: 1.08rem;
          line-height: 1.65;
          color: #333;
          margin: 0 0 2rem 0;
        }
        .research-article-hero-img {
          width: 100%;
          aspect-ratio: 16 / 9;
          object-fit: cover;
          border-radius: 16px;
          border: 2px solid #111;
          box-shadow: 6px 6px 0px #111;
          margin-bottom: 2.75rem;
          display: block;
          background: #eaeaea;
        }
        .research-article-body {
          font-size: 1.02rem;
          line-height: 1.8;
          color: #222;
        }
        .research-article-body h2 {
          font-size: 1.45rem;
          font-weight: 700;
          color: #111;
          margin: 2.25rem 0 0.85rem 0;
        }
        .research-article-body h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #111;
          margin: 1.75rem 0 0.75rem 0;
        }
        .research-article-body p {
          margin: 0 0 1.25rem 0;
        }
        .research-article-body ul,
        .research-article-body ol {
          margin: 0 0 1.5rem 0;
          padding-left: 1.5rem;
        }
        .research-article-body li {
          margin-bottom: 0.6rem;
        }
        .research-article-body blockquote {
          margin: 1.75rem 0;
          padding: 0.75rem 1.25rem;
          border-left: 3px solid #111;
          background: #fff;
          color: #333;
        }
        .research-article-body blockquote p {
          margin: 0;
        }
        .research-article-body code {
          background: rgba(17, 17, 17, 0.08);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          font-size: 0.9em;
        }
        .research-article-body a {
          color: #111;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        @media (max-width: 768px) {
          .research-article-shell {
            padding: 7rem 5% 4.5rem 5%;
          }
          .research-article-hero-img {
            box-shadow: 4px 4px 0px #111;
            margin-bottom: 2rem;
          }
        }
      `}</style>

      <article className="research-article-shell">
        <Link to="/lab/research" className="lab-back-link">
          <i className="fas fa-arrow-left"></i> Back to Research
        </Link>

        <div className="research-article-meta">
          <span className="research-article-pill">Article</span>
          <span className="research-article-pill">{post.track}</span>
          {post.date && <span>{post.date}</span>}
        </div>

        <h1 className="research-article-title">{post.title}</h1>
        {post.summary && <p className="research-article-summary">{post.summary}</p>}

        {post.featuredImage && (
          <img
            src={post.featuredImage}
            alt={post.title}
            className="research-article-hero-img"
          />
        )}

        <div
          className="research-article-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </div>
  );
};

export default LabResearchArticle;
