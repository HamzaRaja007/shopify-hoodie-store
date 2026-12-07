import { useEffect, useState } from 'react';
import { Star, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/productData';

const REVIEWS_STORAGE_KEY = 'atelier_noir_reviews_v1';

function StarRow({ rating, size = 'w-4 h-4' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= rating ? 'fill-[#111111] text-[#111111]' : 'text-[#D4D0C8]'
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection({ colors, sizes }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [color, setColor] = useState(colors[0]?.name || 'Obsidian Black');
  const [size, setSize] = useState('M');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews]);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      verified: true,
      rating,
      color,
      size,
      date: new Date().toISOString().split('T')[0],
      title: title.trim(),
      body: body.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setAuthor('');
    setRating(5);
    setTitle('');
    setBody('');
    setShowForm(false);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3000);
  };

  return (
    <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E5E2DC]">
      {/* Header & Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7C7871] mb-2">
            Verified Feedback
          </p>
          <div className="flex items-center gap-4">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#111111]">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E2DC]">
              <StarRow rating={Math.round(Number(averageRating))} size="w-3.5 h-3.5" />
              <span className="text-xs font-semibold text-[#111111]">{averageRating}</span>
              <span className="text-xs text-[#6B6965]">({reviews.length})</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer self-start md:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{showForm ? 'Close Form' : 'Write a Review'}</span>
        </button>
      </div>

      {submittedNotice && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-[#EEF5EE] border border-[#C6DFC6] text-xs font-medium text-[#2D5A27]">
          Thank you! Your review has been published and saved.
        </div>
      )}

      {/* Write a Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-10 p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E2DC] space-y-5"
        >
          <h3 className="text-base font-semibold text-[#111111]">Share Your Experience</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Jordan K."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8D0] text-sm focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        star <= rating
                          ? 'fill-[#111111] text-[#111111]'
                          : 'text-[#D4D0C8] hover:text-[#8C8880]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
                Colour Purchased
              </label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8D0] text-sm bg-white focus:outline-none focus:border-[#111111]"
              >
                {colors.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
                Size Purchased
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8D0] text-sm bg-white focus:outline-none focus:border-[#111111]"
              >
                {sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
              Review Headline *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your thoughts"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8D0] text-sm focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57544F] mb-1.5">
              Review *
            </label>
            <textarea
              rows={3}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="How is the fit, fabric weight, and finish?"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8D0] text-sm focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] text-[#57544F] hover:text-[#111111] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            >
              Submit Review
            </button>
          </div>
        </form>
      )}

      {/* Review List */}
      <div className="grid md:grid-cols-3 gap-5">
        {reviews.map((rev) => (
          <article
            key={rev.id}
            className="p-6 rounded-2xl bg-white border border-[#E5E2DC] flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <StarRow rating={rev.rating} size="w-3.5 h-3.5" />
                <span className="text-xs text-[#8C8880]">{rev.date}</span>
              </div>
              <h3 className="text-sm font-semibold text-[#111111]">{rev.title}</h3>
              <p className="text-sm text-[#57544F] leading-relaxed">{rev.body}</p>
            </div>

            <div className="pt-4 border-t border-[#F0EDE6] flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-[#111111]">{rev.author}</span>
                {rev.verified && (
                  <span className="inline-flex items-center gap-1 ml-2 text-[#2D5A27] font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
              <span className="text-[#7C7871]">
                {rev.color} · {rev.size}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
