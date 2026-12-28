'use client';

import { useCallback, useEffect, useState } from 'react';

interface BlogSummary {
  slug: string;
  title: string;
  category: string;
  dateIso: string;
  dateFull: string;
  url: string;
}

interface ReviewSummary {
  slug: string;
  productName: string;
  category: string;
  overallScore: number;
  officialUrl: string;
  url: string;
}

interface BlogSectionDraft {
  heading: string;
  paragraphsText: string;
  bulletsText: string;
}

interface SiteSettingsDraft {
  brandName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  instagramUrl: string;
  facebookUrl?: string;
  address: string;
  hours: string;
  languages: string;
  description: string;
  heroHeadline: string;
  heroSubtitle: string;
  aboutHeadline: string;
  aboutSummary: string;
}

const IMAGE_OPTIONS = [
  '/images/editorial/veneers-craft.jpg',
  '/images/editorial/digital-smile-3d.jpg',
  '/images/editorial/smile-lifestyle.jpg',
  '/images/reviews/prodentim/prodentim-og.jpg',
  '/images/reviews/prodentim/prodentim-hero.webp',
  '/images/reviews/prodentim/prodentim-blend.webp',
  '/images/reviews/prodentim/prodentim-3-bottles.webp',
  '/images/blog/l1.webp',
  '/images/blog/l2.webp',
  '/images/blog/l3.webp',
  '/images/blog/l4.webp',
  '/images/blog/l5.webp',
  '/images/misc/p3.webp',
];

const EMPTY_BLOG_FORM = {
  slug: '',
  title: '',
  metaDescription: '',
  keywordsText: '',
  category: 'Oral Probiotics',
  readTime: '5 min read',
  dateIso: '2026-08-15',
  image: '/images/reviews/prodentim/prodentim-og.jpg',
  imageAlt: '',
  relatedReviewSlug: 'prodentim-reviews',
  relatedReviewLabel: 'Read Dr. Jeinner Guerra’s Complete ProDentim Dentist Review',
  excerpt: '',
  intro: '',
  keyTakeaway: '',
};

export default function AdminCmsClient() {
  const [token, setToken] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'blogs' | 'reviews' | 'orders' | 'settings'>('blogs');

  const [blogs, setBlogs] = useState<BlogSummary[]>([]);
  const [reviews, setReviews] = useState<ReviewSummary[]>([]);
  const [orderLinks, setOrderLinks] = useState<Record<string, string>>({});
  const [settings, setSettings] = useState<SiteSettingsDraft | null>(null);

  const [blogForm, setBlogForm] = useState(EMPTY_BLOG_FORM);
  const [blogSections, setBlogSections] = useState<BlogSectionDraft[]>([
    { heading: '', paragraphsText: '', bulletsText: '' },
  ]);

  const [selectedReviewSlug, setSelectedReviewSlug] = useState('');
  const [reviewJsonText, setReviewJsonText] = useState('');

  const [orderSlug, setOrderSlug] = useState('');
  const [orderDest, setOrderDest] = useState('');

  const fetchAll = useCallback(async (authToken: string) => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/muse/content/?kind=all', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        setAuthed(false);
        setStatusMsg({ type: 'err', text: 'Invalid Muse API Secret token.' });
        return;
      }
      const data = await res.json();
      setBlogs(data.blogs || []);
      setReviews(data.reviews || []);
      setOrderLinks(data.orderLinks || {});
      setSettings(data.settings || null);
      setToken(authToken);
      setAuthed(true);
      sessionStorage.setItem('muse_cms_token', authToken);
    } catch {
      setStatusMsg({ type: 'err', text: 'Could not reach content API.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem('muse_cms_token');
    if (saved) {
      setTokenInput(saved);
      fetchAll(saved);
    }
  }, [fetchAll]);

  const loadBlogForEdit = async (slug: string) => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/muse/content/?kind=blog&slug=${encodeURIComponent(slug)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const post = await res.json();
      setBlogForm({
        slug: post.slug || '',
        title: post.title || '',
        metaDescription: post.metaDescription || '',
        keywordsText: (post.keywords || []).join(', '),
        category: post.category || 'Oral Probiotics',
        readTime: post.readTime || '5 min read',
        dateIso: post.dateIso || '2026-08-15',
        image: post.image || IMAGE_OPTIONS[0],
        imageAlt: post.imageAlt || '',
        relatedReviewSlug: post.relatedReviewSlug || '',
        relatedReviewLabel: post.relatedReviewLabel || '',
        excerpt: post.excerpt || '',
        intro: post.intro || '',
        keyTakeaway: post.keyTakeaway || '',
      });
      setBlogSections(
        (post.sections || []).map((s: { heading: string; paragraphs: string[]; bullets?: string[] }) => ({
          heading: s.heading || '',
          paragraphsText: (s.paragraphs || []).join('\n\n'),
          bulletsText: (s.bullets || []).join('\n'),
        })),
      );
    } catch {
      setStatusMsg({ type: 'err', text: 'Failed to load blog article.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);
    try {
      const payload = {
        slug: blogForm.slug,
        title: blogForm.title,
        metaDescription: blogForm.metaDescription,
        keywords: blogForm.keywordsText
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
        category: blogForm.category,
        readTime: blogForm.readTime,
        dateIso: blogForm.dateIso,
        image: blogForm.image,
        imageAlt: blogForm.imageAlt,
        relatedReviewSlug: blogForm.relatedReviewSlug || undefined,
        relatedReviewLabel: blogForm.relatedReviewLabel || undefined,
        excerpt: blogForm.excerpt,
        intro: blogForm.intro,
        keyTakeaway: blogForm.keyTakeaway,
        sections: blogSections.map((sec) => ({
          heading: sec.heading,
          paragraphs: sec.paragraphsText
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean),
          bullets: sec.bulletsText
            .split('\n')
            .map((b) => b.trim())
            .filter(Boolean),
        })),
      };
      const res = await fetch('/api/muse/content/', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'blog', payload }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Save failed');
      setStatusMsg({ type: 'ok', text: `Blog saved (${out.status}): ${out.url} — Vercel auto-deploy triggered (~45s).` });
      await fetchAll(token);
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save blog.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBlog = async (slug: string) => {
    if (!confirm(`Delete blog "${slug}"?`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/muse/content/?kind=blog&slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Delete failed');
      setStatusMsg({ type: 'ok', text: `Deleted blog "${slug}". Vercel is updating live site.` });
      await fetchAll(token);
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    } finally {
      setLoading(false);
    }
  };

  const loadReviewForEdit = async (slug: string) => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/muse/content/?kind=review&slug=${encodeURIComponent(slug)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSelectedReviewSlug(slug);
      setReviewJsonText(JSON.stringify(data, null, 2));
    } catch {
      setStatusMsg({ type: 'err', text: 'Failed to load review JSON.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);
    try {
      const payload = JSON.parse(reviewJsonText);
      const res = await fetch('/api/muse/content/', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'review', payload }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Save review failed');
      setStatusMsg({ type: 'ok', text: `Review saved (${out.status}): ${out.url}` });
      await fetchAll(token);
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Invalid JSON or save error.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOrderLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/muse/content/', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'orderLink', payload: { slug: orderSlug, destination: orderDest } }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Save order link failed');
      setStatusMsg({ type: 'ok', text: `Saved /order/${out.slug}/ -> ${out.destination} (live immediately!)` });
      setOrderSlug('');
      setOrderDest('');
      await fetchAll(token);
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save link.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOrderLink = async (slug: string) => {
    if (!confirm(`Delete /order/${slug}/ redirect?`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/muse/content/?kind=orderLink&slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Delete failed');
      setStatusMsg({ type: 'ok', text: `Removed /order/${slug}/.` });
      await fetchAll(token);
    } catch {
      setStatusMsg({ type: 'err', text: 'Failed to remove order link.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/muse/content/', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'siteSettings', payload: settings }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Save failed');
      setStatusMsg({ type: 'ok', text: 'Website & clinic settings saved cleanly! Auto-deploying (~45s).' });
      await fetchAll(token);
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setLoading(false);
    }
  };

  if (!authed) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="bg-light p-4 p-md-5 rounded-1 border">
            <h2 className="fs-22 mb-2">Sign In to Content Manager</h2>
            <p className="fs-14 mb-3">
              Enter your <strong>Muse Bearer Token</strong> to edit blogs, supplement reviews, /order/ links, and clinic content without editing any code.
            </p>
            {statusMsg && (
              <div className="alert alert-danger py-2 fs-14">{statusMsg.text}</div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchAll(tokenInput.trim());
              }}
            >
              <label className="fw-bold mb-1 d-block" htmlFor="muse-token">Muse API Secret</label>
              <input
                id="muse-token"
                type="password"
                className="form-control mb-3"
                placeholder="Paste your MUSE_API_SECRET token..."
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                required
              />
              <button type="submit" className="btn-main w-100" disabled={loading}>
                <span>{loading ? 'Verifying...' : 'Open Dashboard'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {statusMsg && (
        <div className={`alert ${statusMsg.type === 'ok' ? 'alert-success' : 'alert-danger'} mb-4`}>
          {statusMsg.text}
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4 pb-3 border-bottom">
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className={activeTab === 'blogs' ? 'btn-main' : 'btn-main btn-line'}
            onClick={() => setActiveTab('blogs')}
          >
            <span>Blogs ({blogs.length})</span>
          </button>
          <button
            type="button"
            className={activeTab === 'reviews' ? 'btn-main' : 'btn-main btn-line'}
            onClick={() => setActiveTab('reviews')}
          >
            <span>Reviews ({reviews.length})</span>
          </button>
          <button
            type="button"
            className={activeTab === 'orders' ? 'btn-main' : 'btn-main btn-line'}
            onClick={() => setActiveTab('orders')}
          >
            <span>Affiliate /order/ Links ({Object.keys(orderLinks).length})</span>
          </button>
          <button
            type="button"
            className={activeTab === 'settings' ? 'btn-main' : 'btn-main btn-line'}
            onClick={() => setActiveTab('settings')}
          >
            <span>Clinic &amp; Homepage Text</span>
          </button>
        </div>
        <button
          type="button"
          className="btn-main btn-line"
          onClick={() => {
            sessionStorage.removeItem('muse_cms_token');
            setAuthed(false);
            setToken('');
          }}
        >
          <span>Lock Panel</span>
        </button>
      </div>

      {activeTab === 'blogs' && (
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="bg-light p-4 rounded-1 border">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fs-20 mb-0">Published Blogs</h2>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => {
                    setBlogForm(EMPTY_BLOG_FORM);
                    setBlogSections([{ heading: '', paragraphsText: '', bulletsText: '' }]);
                  }}
                >
                  + New Blog
                </button>
              </div>
              <div className="d-flex flex-column gap-2">
                {blogs.map((b) => (
                  <div key={b.slug} className="bg-white p-3 rounded-1 border d-flex justify-content-between align-items-start gap-2">
                    <div className="min-w-0">
                      <div className="fw-bold text-dark fs-14">{b.title}</div>
                      <div className="fs-12 text-muted">
                        {b.dateFull} · {b.category}
                      </div>
                    </div>
                    <div className="d-flex gap-1 flex-shrink-0">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => loadBlogForEdit(b.slug)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteBlog(b.slug)}
                      >
                        Del
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form onSubmit={handleSaveBlog} className="bg-light p-4 rounded-1 border">
              <h2 className="fs-20 mb-3">{blogForm.slug ? `Edit / Publish: ${blogForm.slug}` : 'Write New Blog'}</h2>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="fw-600 fs-13 mb-1">URL Slug</label>
                  <input
                    className="form-control"
                    placeholder="e.g. prodentim-benefits-for-seniors"
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label className="fw-600 fs-13 mb-1">Category</label>
                  <input
                    className="form-control"
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  />
                </div>
                <div className="col-md-3">
                  <label className="fw-600 fs-13 mb-1">Publish Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={blogForm.dateIso}
                    onChange={(e) => setBlogForm({ ...blogForm, dateIso: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <label className="fw-600 fs-13 mb-1">Headline (Title)</label>
                  <input
                    className="form-control"
                    value={blogForm.title}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="fw-600 fs-13 mb-1">
                    Meta Description ({blogForm.metaDescription.length}/160 chars)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={160}
                    className="form-control"
                    value={blogForm.metaDescription}
                    onChange={(e) => setBlogForm({ ...blogForm, metaDescription: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-600 fs-13 mb-1">Featured Image</label>
                  <select
                    className="form-control"
                    value={blogForm.image}
                    onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                  >
                    {IMAGE_OPTIONS.map((img) => (
                      <option key={img} value={img}>{img}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="fw-600 fs-13 mb-1">Image Alt Text</label>
                  <input
                    className="form-control"
                    value={blogForm.imageAlt}
                    onChange={(e) => setBlogForm({ ...blogForm, imageAlt: e.target.value })}
                    placeholder="Natural descriptive image alt"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-600 fs-13 mb-1">Link to Review Slug (optional)</label>
                  <input
                    className="form-control"
                    value={blogForm.relatedReviewSlug}
                    onChange={(e) => setBlogForm({ ...blogForm, relatedReviewSlug: e.target.value })}
                    placeholder="prodentim-reviews"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-600 fs-13 mb-1">Keywords (comma separated)</label>
                  <input
                    className="form-control"
                    value={blogForm.keywordsText}
                    onChange={(e) => setBlogForm({ ...blogForm, keywordsText: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <label className="fw-600 fs-13 mb-1">Card Excerpt</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="fw-600 fs-13 mb-1">Opening Intro Paragraph</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={blogForm.intro}
                    onChange={(e) => setBlogForm({ ...blogForm, intro: e.target.value })}
                    required
                  />
                </div>

                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label className="fw-bold mb-0">Article Sections</label>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setBlogSections([...blogSections, { heading: '', paragraphsText: '', bulletsText: '' }])}
                    >
                      + Add Section
                    </button>
                  </div>
                  {blogSections.map((sec, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-1 border mb-3">
                      <input
                        className="form-control mb-2"
                        placeholder={`Section #${idx + 1} Heading`}
                        value={sec.heading}
                        onChange={(e) => {
                          const copy = [...blogSections];
                          copy[idx].heading = e.target.value;
                          setBlogSections(copy);
                        }}
                        required
                      />
                      <textarea
                        rows={3}
                        className="form-control mb-2"
                        placeholder="Paragraphs (separate multiple paragraphs with a blank line)"
                        value={sec.paragraphsText}
                        onChange={(e) => {
                          const copy = [...blogSections];
                          copy[idx].paragraphsText = e.target.value;
                          setBlogSections(copy);
                        }}
                        required
                      />
                      <textarea
                        rows={2}
                        className="form-control"
                        placeholder="Optional bullet points (one per line)"
                        value={sec.bulletsText}
                        onChange={(e) => {
                          const copy = [...blogSections];
                          copy[idx].bulletsText = e.target.value;
                          setBlogSections(copy);
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="col-12">
                  <label className="fw-600 fs-13 mb-1">Clinical Key Takeaway</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    value={blogForm.keyTakeaway}
                    onChange={(e) => setBlogForm({ ...blogForm, keyTakeaway: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-main" disabled={loading}>
                    <span>{loading ? 'Publishing...' : 'Save & Publish Blog'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="bg-light p-4 rounded-1 border">
              <h2 className="fs-20 mb-3">Product Reviews</h2>
              {reviews.map((r) => (
                <div key={r.slug} className="bg-white p-3 rounded-1 border mb-2 d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-bold text-dark">{r.productName}</div>
                    <div className="fs-12 text-muted">{r.overallScore}/5 · {r.officialUrl}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => loadReviewForEdit(r.slug)}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-8">
            <form onSubmit={handleSaveReview} className="bg-light p-4 rounded-1 border">
              <h2 className="fs-20 mb-2">
                {selectedReviewSlug ? `Edit Review Content: ${selectedReviewSlug}` : 'Select a review on the left to edit'}
              </h2>
              <textarea
                rows={18}
                className="form-control font-monospace fs-13 mb-3"
                value={reviewJsonText}
                onChange={(e) => setReviewJsonText(e.target.value)}
                placeholder="Click Edit on a review to load its full structured JSON content..."
              />
              <button type="submit" className="btn-main" disabled={loading || !reviewJsonText}>
                <span>Save Review Changes</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="bg-light p-4 rounded-1 border">
              <h2 className="fs-20 mb-3">Active /order/ Redirects (Instant Live Updates)</h2>
              {Object.entries(orderLinks).map(([slug, dest]) => (
                <div key={slug} className="bg-white p-3 rounded-1 border mb-2 d-flex justify-content-between align-items-center gap-2">
                  <div className="min-w-0">
                    <div className="fw-bold text-dark">/order/{slug}/</div>
                    <div className="fs-12 text-muted text-truncate">{dest}</div>
                  </div>
                  <div className="d-flex gap-1 flex-shrink-0">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => {
                        setOrderSlug(slug);
                        setOrderDest(dest);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteOrderLink(slug)}
                    >
                      Del
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <form onSubmit={handleSaveOrderLink} className="bg-light p-4 rounded-1 border">
              <h2 className="fs-20 mb-3">Add or Update Affiliate /order/ Link</h2>
              <label className="fw-600 fs-13 mb-1">Short Slug (e.g. prodentim)</label>
              <input
                className="form-control mb-3"
                value={orderSlug}
                onChange={(e) => setOrderSlug(e.target.value)}
                required
              />
              <label className="fw-600 fs-13 mb-1">Destination Affiliate URL (https://...)</label>
              <input
                type="url"
                className="form-control mb-3"
                value={orderDest}
                onChange={(e) => setOrderDest(e.target.value)}
                required
              />
              <button type="submit" className="btn-main" disabled={loading}>
                <span>Save /order/ Link</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'settings' && settings && (
        <form onSubmit={handleSaveSettings} className="bg-light p-4 rounded-1 border">
          <h2 className="fs-20 mb-3">Homepage &amp; Clinic Copy</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="fw-600 fs-13 mb-1">Homepage Hero Subtitle</label>
              <input
                className="form-control"
                value={settings.heroSubtitle}
                onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="fw-600 fs-13 mb-1">Clinic Hours</label>
              <input
                className="form-control"
                value={settings.hours}
                onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="fw-600 fs-13 mb-1">Homepage Hero H1 Headline</label>
              <input
                className="form-control"
                value={settings.heroHeadline}
                onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="fw-600 fs-13 mb-1">About Section Headline</label>
              <input
                className="form-control"
                value={settings.aboutHeadline}
                onChange={(e) => setSettings({ ...settings, aboutHeadline: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="fw-600 fs-13 mb-1">About Section Summary</label>
              <textarea
                rows={3}
                className="form-control"
                value={settings.aboutSummary}
                onChange={(e) => setSettings({ ...settings, aboutSummary: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="fw-600 fs-13 mb-1">Homepage Meta Description ({settings.description.length}/160)</label>
              <textarea
                rows={2}
                maxLength={160}
                className="form-control"
                value={settings.description}
                onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="fw-600 fs-13 mb-1">Phone</label>
              <input
                className="form-control"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="fw-600 fs-13 mb-1">WhatsApp URL</label>
              <input
                className="form-control"
                value={settings.whatsappUrl}
                onChange={(e) => setSettings({ ...settings, whatsappUrl: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="fw-600 fs-13 mb-1">Email</label>
              <input
                className="form-control"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="fw-600 fs-13 mb-1">Instagram URL</label>
              <input
                className="form-control"
                value={settings.instagramUrl}
                onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="fw-600 fs-13 mb-1">Facebook URL</label>
              <input
                className="form-control"
                value={settings.facebookUrl || ''}
                onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="fw-600 fs-13 mb-1">Clinic Address</label>
              <input
                className="form-control"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn-main" disabled={loading}>
                <span>Save Website Settings</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
