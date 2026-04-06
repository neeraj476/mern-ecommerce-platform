import React, { useState, useEffect } from "react";
import API from "../services/api";

/* ═══════════════════════════════════════════
   STYLES
═══════════════════════════════════════════ */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  .rv * { box-sizing: border-box; font-family: 'Inter', sans-serif; }
  .rv   { margin-top: 52px; color: #e8eaf0; }

  .rv-title {
    font-size: 20px; font-weight: 700;
    padding-bottom: 14px;
    border-bottom: 1px solid #2e3347;
    margin-bottom: 28px;
  }

  /* top row */
  .rv-top {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 32px;
  }
  @media (max-width: 640px) { .rv-top { grid-template-columns: 1fr; } }

  /* summary card */
  .rv-summary {
    background: #1a1d27; border: 1px solid #2e3347;
    border-radius: 14px; padding: 24px;
    display: flex; flex-direction: column; justify-content: center;
  }
  .rv-big      { font-size: 56px; font-weight: 700; line-height: 1; color: #e8eaf0; }
  .rv-out-of   { font-size: 13px; color: #7b8099; margin: 6px 0 14px; }
  .rv-bar-row  { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; font-size: 12px; color: #7b8099; }
  .rv-bar-track { flex: 1; height: 6px; background: #2e3347; border-radius: 99px; overflow: hidden; }
  .rv-bar-fill  { height: 100%; border-radius: 99px; background: linear-gradient(90deg,#c026d3,#e879f9); transition: width 0.6s ease; }
  .rv-bar-count { width: 20px; text-align: right; }

  /* form card */
  .rv-form-card {
    background: #1a1d27; border: 1px solid #2e3347;
    border-radius: 14px; padding: 24px;
  }
  .rv-form-title { font-size: 15px; font-weight: 600; margin-bottom: 16px; color: #e8eaf0; }

  /* star picker */
  .rv-star-row { display: flex; gap: 4px; align-items: center; margin-bottom: 14px; }
  .rv-star-btn {
    background: none; border: none; cursor: pointer;
    font-size: 30px; padding: 0; line-height: 1;
    transition: transform 0.12s;
  }
  .rv-star-btn:hover { transform: scale(1.25); }
  .rv-star-btn.lit   { color: #facc15; }
  .rv-star-btn.dim   { color: #2e3347; }
  .rv-rating-label   { font-size: 13px; color: #7b8099; margin-left: 6px; }

  /* inputs */
  .rv-input, .rv-textarea {
    width: 100%; background: #232736;
    border: 1px solid #2e3347; border-radius: 8px;
    padding: 10px 14px; color: #e8eaf0;
    font-size: 14px; font-family: 'Inter', sans-serif;
    outline: none; transition: border-color 0.2s; margin-bottom: 10px;
  }
  .rv-input::placeholder, .rv-textarea::placeholder { color: #4a4f66; }
  .rv-input:focus, .rv-textarea:focus { border-color: #c026d3; }
  .rv-textarea { resize: vertical; }
  .rv-char-count { font-size: 11px; color: #4a4f66; text-align: right; margin-bottom: 8px; margin-top: -6px; }

  /* submit */
  .rv-submit {
    width: 100%; padding: 11px; border: none; border-radius: 8px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
    letter-spacing: 0.02em; transition: opacity 0.2s, transform 0.15s;
  }
  .rv-submit:hover    { opacity: 0.88; transform: translateY(-1px); }
  .rv-submit:active   { transform: translateY(0); }
  .rv-submit:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  .rv-error   { font-size: 13px; color: #f87171; margin-bottom: 8px; }
  .rv-success { font-size: 13px; color: #4ade80; margin-bottom: 8px; }
  .rv-login-note { color: #7b8099; font-size: 14px; padding: 20px 0; }
  .rv-login-note a { color: #e879f9; text-decoration: none; }
  .rv-login-note a:hover { text-decoration: underline; }

  /* sort bar */
  .rv-sort-row { display: flex; align-items: center; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
  .rv-sort-label { font-size: 13px; color: #7b8099; }
  .rv-sort-btn {
    background: #1a1d27; border: 1px solid #2e3347;
    border-radius: 6px; color: #7b8099;
    padding: 5px 12px; font-size: 12px; cursor: pointer; transition: all 0.2s;
  }
  .rv-sort-btn:hover, .rv-sort-btn.active { border-color: #c026d3; color: #e879f9; }

  /* review card */
  .rv-card {
    background: #1a1d27; border: 1px solid #2e3347;
    border-radius: 14px; padding: 20px 22px; margin-bottom: 14px; transition: border-color 0.2s;
  }
  .rv-card:hover { border-color: #3a3f55; }
  .rv-card-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 10px; }
  .rv-user-row    { display: flex; align-items: center; gap: 12px; }
  .rv-avatar {
    width: 40px; height: 40px; border-radius: 50%;
    background: linear-gradient(135deg, #7c3aed, #c026d3);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700; color: #fff; flex-shrink: 0;
  }
  .rv-user-name { font-size: 14px; font-weight: 600; color: #e8eaf0; }
  .rv-user-meta { display: flex; gap: 8px; align-items: center; margin-top: 3px; flex-wrap: wrap; }
  .rv-date      { font-size: 12px; color: #7b8099; }
  .rv-verified  {
    font-size: 11px; color: #4ade80;
    background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.25);
    border-radius: 4px; padding: 1px 6px;
  }
  .rv-card-stars   { display: flex; gap: 2px; margin-bottom: 6px; }
  .rv-s            { font-size: 14px; }
  .rv-s.lit        { color: #facc15; }
  .rv-s.dim        { color: #2e3347; }
  .rv-review-title { font-size: 15px; font-weight: 600; color: #e8eaf0; margin-bottom: 6px; }
  .rv-comment      { font-size: 14px; color: #9097b0; line-height: 1.7; }

  /* footer */
  .rv-card-footer {
    display: flex; align-items: center; justify-content: space-between;
    margin-top: 14px; padding-top: 12px; border-top: 1px solid #2e3347;
  }
  .rv-helpful-btn {
    background: none; border: 1px solid #2e3347; border-radius: 6px; color: #7b8099;
    padding: 5px 12px; font-size: 12px; cursor: pointer;
    display: flex; align-items: center; gap: 6px; transition: all 0.2s;
  }
  .rv-helpful-btn:hover  { border-color: #c026d3; color: #e879f9; }
  .rv-helpful-btn.voted  { border-color: #c026d3; color: #e879f9; background: rgba(192,38,211,0.08); }
  .rv-card-actions       { display: flex; gap: 8px; }
  .rv-edit-btn, .rv-del-btn {
    background: none; border: 1px solid #2e3347; border-radius: 6px;
    font-size: 12px; cursor: pointer; padding: 5px 10px; transition: all 0.2s; color: #7b8099;
  }
  .rv-edit-btn:hover { border-color: #c026d3; color: #e879f9; }
  .rv-del-btn:hover  { border-color: #ef4444; color: #f87171; }

  /* inline edit */
  .rv-edit-form { margin-top: 14px; padding-top: 14px; border-top: 1px solid #2e3347; }
  .rv-cancel-btn {
    flex: 1; padding: 11px; border-radius: 8px;
    background: transparent; border: 1px solid #2e3347;
    color: #7b8099; cursor: pointer; font-size: 14px;
  }

  /* empty / loading */
  .rv-empty { text-align: center; color: #4a4f66; font-size: 14px; padding: 40px 0; }

  /* pagination */
  .rv-pagination { display: flex; justify-content: center; gap: 8px; margin-top: 20px; }
  .rv-page-btn {
    background: #1a1d27; border: 1px solid #2e3347; border-radius: 6px;
    color: #7b8099; padding: 6px 14px; font-size: 13px; cursor: pointer; transition: all 0.2s;
  }
  .rv-page-btn:hover, .rv-page-btn.active { border-color: #c026d3; color: #e879f9; background: rgba(192,38,211,0.08); }
  .rv-page-btn:disabled { opacity: 0.35; cursor: not-allowed; }
`;

/* ═══════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════ */
const initials = (name = "") =>
  name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const StarDisplay = ({ value }) =>
  [...Array(5)].map((_, i) => (
    <span key={i} className={`rv-s ${i < Math.round(value) ? "lit" : "dim"}`}>★</span>
  ));

const RATING_LABELS = ["", "Terrible", "Poor", "Average", "Good", "Excellent"];

const SORT_OPTIONS = [
  { key: "newest",  label: "Newest"       },
  { key: "highest", label: "Top Rated"    },
  { key: "lowest",  label: "Low Rated"    },
  { key: "helpful", label: "Most Helpful" },
];

/* ═══════════════════════════════════════════
   INLINE EDIT FORM
═══════════════════════════════════════════ */
const EditForm = ({ review, onSave, onCancel }) => {
  const [rating,  setRating]  = useState(review.rating);
  const [hover,   setHover]   = useState(0);
  const [title,   setTitle]   = useState(review.title || "");
  const [comment, setComment] = useState(review.comment);
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState("");


  const handleSave = async () => {
    if (!rating)         return setError("Please select a rating.");
    if (!comment.trim()) return setError("Please write a comment.");
    setSaving(true); setError("");
    try {
      const res = await API.put(`/reviews/${review._id}`, { rating, title, comment });
      onSave(res.data.review);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rv-edit-form">
      <div className="rv-star-row">
        {[1,2,3,4,5].map((s) => (
          <button key={s} type="button"
            className={`rv-star-btn ${s <= (hover || rating) ? "lit" : "dim"}`}
            onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
            onClick={() => setRating(s)}
          >★</button>
        ))}
        {rating > 0 && <span className="rv-rating-label">{RATING_LABELS[rating]}</span>}
      </div>

      <input className="rv-input" placeholder="Review title (optional)"
        value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} />

      <textarea className="rv-textarea" rows={3}
        placeholder="Update your comment…"
        value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} />
      <div className="rv-char-count">{comment.length}/1000</div>

      {error && <div className="rv-error">{error}</div>}

      <div style={{ display: "flex", gap: 8 }}>
        <button className="rv-submit" style={{ flex: 1 }} onClick={handleSave} disabled={saving}>
          {saving ? "Saving…" : "Save Changes"}
        </button>
        <button type="button" className="rv-cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   REVIEW CARD
═══════════════════════════════════════════ */
const ReviewCard = ({ review, currentUser, onDeleted, onUpdated }) => {
  const [editing,      setEditing]      = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulVotes?.length || 0);
  const [voted,        setVoted]        = useState(
    currentUser && review.helpfulVotes?.some(
      (id) => id === currentUser._id || id?.toString() === currentUser._id
    )
  );

  const isOwner =
    currentUser &&
    (review.user?._id === currentUser._id || review.user === currentUser._id);

  const handleDelete = async () => {
    if (!window.confirm("Delete your review?")) return;
    try {
      await API.delete(`/reviews/${review._id}`);   // DELETE /api/reviews/:id
      onDeleted(review._id);
    } catch {
      alert("Could not delete review.");
    }
  };

  const handleHelpful = async () => {
    if (!currentUser) return alert("Please log in to vote.");
    try {
      const res = await API.put(`/reviews/${review._id}/helpful`); // PUT /api/reviews/:id/helpful
      setHelpfulCount(res.data.helpfulCount);
      setVoted(res.data.voted);
    } catch {
      alert("Could not record vote.");
    }
  };

  return (
    <div className="rv-card">
      <div className="rv-card-header">
        <div className="rv-user-row">
          <div className="rv-avatar">{initials(review.user?.name)}</div>
          <div>
            <div className="rv-user-name">{review.user?.name || "Anonymous"}</div>
            <div className="rv-user-meta">
              <span className="rv-date">{formatDate(review.createdAt)}</span>
              {review.isVerifiedPurchase && (
                <span className="rv-verified">✓ Verified Purchase</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="rv-card-stars">
        <StarDisplay value={review.rating} />
      </div>

      {review.title && <div className="rv-review-title">{review.title}</div>}
      <p className="rv-comment">{review.comment}</p>

      {editing && (
        <EditForm
          review={review}
          onSave={(updated) => { onUpdated(updated); setEditing(false); }}
          onCancel={() => setEditing(false)}
        />
      )}

      <div className="rv-card-footer">
        <button
          className={`rv-helpful-btn ${voted ? "voted" : ""}`}
          onClick={handleHelpful}
        >
          👍 Helpful {helpfulCount > 0 && `(${helpfulCount})`}
        </button>

        {isOwner && !editing && (
          <div className="rv-card-actions">
            <button className="rv-edit-btn" onClick={() => setEditing(true)}>✏ Edit</button>
            <button className="rv-del-btn"  onClick={handleDelete}>🗑 Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   MAIN — ReviewSection
═══════════════════════════════════════════ */
const ReviewSection = ({ productId, currentUser }) => {
  const [reviews,     setReviews]     = useState([]);
  const [breakdown,   setBreakdown]   = useState([]);
  const [pagination,  setPagination]  = useState({ total: 0, page: 1, pages: 1 });
  const [sort,        setSort]        = useState("newest");
  const [loading,     setLoading]     = useState(true);

  // form
  const [rating,      setRating]      = useState(0);
  const [hover,       setHover]       = useState(0);
  const [title,       setTitle]       = useState("");
  const [comment,     setComment]     = useState("");
  const [submitting,  setSubmitting]  = useState(false);
  const [formError,   setFormError]   = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const alreadyReviewed = reviews.some(
    (r) => r.user?._id === currentUser?._id || r.user === currentUser?._id
  );

  /* fetch */
  const fetchReviews = async (page = 1) => {
    setLoading(true);
    try {
      // GET /api/reviews/product/:productId
      const res = await API.get(
        `/reviews/product/${productId}?sort=${sort}&page=${page}&limit=5`
      );
      setReviews(res.data.reviews || []);
      setBreakdown(res.data.ratingBreakdown || []);
      setPagination(res.data.pagination || { total: 0, page: 1, pages: 1 });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (productId) fetchReviews(1); }, [productId, sort]);

  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  const countFor = (star) => breakdown.find((b) => b._id === star)?.count || 0;

  /* submit */
  const handleSubmit = async () => {
    if (!rating)         return setFormError("Please select a star rating.");
    if (!comment.trim()) return setFormError("Please write a comment.");
    setFormError(""); setSubmitting(true);
    try {
      // POST /api/reviews/product/:productId
      await API.post(`/reviews/product/${productId}`, { rating, title, comment });
      setFormSuccess("✅ Review posted!");
      setRating(0); setTitle(""); setComment("");
      fetchReviews(1);
      setTimeout(() => setFormSuccess(""), 3000);
    } catch (err) {
      setFormError(err?.response?.data?.message || "Failed to post review.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleted = (id) => {
    setReviews((prev) => prev.filter((r) => r._id !== id));
    fetchReviews(pagination.page);
  };

  const handleUpdated = (updated) =>
    setReviews((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));

  return (
    <>
      <style>{css}</style>

      <div className="rv">
        {/* title */}
        <div className="rv-title">
          Customer Reviews
          {pagination.total > 0 && (
            <span style={{ color: "#7b8099", fontWeight: 400, fontSize: 15, marginLeft: 10 }}>
              ({pagination.total})
            </span>
          )}
        </div>

        <div className="rv-top">
          {/* ── summary ── */}
          <div className="rv-summary">
            <div className="rv-big">{avg}</div>
            <div className="rv-card-stars">
              <StarDisplay value={parseFloat(avg)} />
            </div>
            <div className="rv-out-of">out of 5 · {pagination.total} reviews</div>

            {[5,4,3,2,1].map((star) => {
              const count = countFor(star);
              const pct   = pagination.total ? Math.round((count / pagination.total) * 100) : 0;
              return (
                <div key={star} className="rv-bar-row">
                  <span style={{ width: 12, textAlign: "right" }}>{star}</span>
                  <span style={{ color: "#facc15", fontSize: 12 }}>★</span>
                  <div className="rv-bar-track">
                    <div className="rv-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="rv-bar-count">{count}</span>
                </div>
              );
            })}
          </div>

          {/* ── form ── */}
          <div className="rv-form-card">
            {!currentUser ? (
              <p className="rv-login-note">
                <a href="/login">Log in</a> to leave a review.
              </p>
            ) : alreadyReviewed ? (
              <p className="rv-login-note" style={{ color: "#4ade80" }}>
                ✓ You've already reviewed this product.
              </p>
            ) : (
              <>
                <div className="rv-form-title">Write a Review</div>

                <div className="rv-star-row">
                  {[1,2,3,4,5].map((s) => (
                    <button key={s} type="button"
                      className={`rv-star-btn ${s <= (hover || rating) ? "lit" : "dim"}`}
                      onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(s)} aria-label={`${s} stars`}
                    >★</button>
                  ))}
                  {rating > 0 && (
                    <span className="rv-rating-label">{RATING_LABELS[rating]}</span>
                  )}
                </div>

                <input className="rv-input"
                  placeholder="Review title (optional)"
                  value={title} onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                />

                <textarea className="rv-textarea" rows={4}
                  placeholder="Share your experience with this product…"
                  value={comment} onChange={(e) => setComment(e.target.value)}
                  maxLength={1000}
                />
                <div className="rv-char-count">{comment.length}/1000</div>

                {formError   && <div className="rv-error">{formError}</div>}
                {formSuccess && <div className="rv-success">{formSuccess}</div>}

                <button className="rv-submit" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? "Posting…" : "✦ Post Review"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* sort bar */}
        {reviews.length > 0 && (
          <div className="rv-sort-row">
            <span className="rv-sort-label">Sort:</span>
            {SORT_OPTIONS.map((opt) => (
              <button key={opt.key}
                className={`rv-sort-btn ${sort === opt.key ? "active" : ""}`}
                onClick={() => setSort(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {/* list */}
        {loading ? (
          <div className="rv-empty">Loading reviews…</div>
        ) : reviews.length === 0 ? (
          <div className="rv-empty">No reviews yet — be the first!</div>
        ) : (
          reviews.map((r) => (
            <ReviewCard key={r._id} review={r}
              currentUser={currentUser}
              onDeleted={handleDeleted}
              onUpdated={handleUpdated}
            />
          ))
        )}

        {/* pagination */}
        {pagination.pages > 1 && (
          <div className="rv-pagination">
            <button className="rv-page-btn"
              disabled={pagination.page === 1}
              onClick={() => fetchReviews(pagination.page - 1)}
            >← Prev</button>

            {[...Array(pagination.pages)].map((_, i) => (
              <button key={i}
                className={`rv-page-btn ${pagination.page === i + 1 ? "active" : ""}`}
                onClick={() => fetchReviews(i + 1)}
              >{i + 1}</button>
            ))}

            <button className="rv-page-btn"
              disabled={pagination.page === pagination.pages}
              onClick={() => fetchReviews(pagination.page + 1)}
            >Next →</button>
          </div>
        )}
      </div>
    </>
  );
};

export default ReviewSection;