import { useState } from "react";
import toast from "react-hot-toast";

import { createConfession } from "../services/confessionService";

const ConfessionForm = ({ onCreated }) => {
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!content.trim()) {
      toast.error("Confession cannot be empty");
      return;
    }

    if (content.length > 500) {
      toast.error("Maximum length is 500 characters");
      return;
    }

    try {
      setSubmitting(true);
      await createConfession({ content: content.trim() });
      setContent("");
      toast.success("Confession posted");
      onCreated();
    } catch (_error) {
      toast.error("Could not post confession");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <label htmlFor="content" className="mb-2 block text-sm font-semibold text-slate-800">
        Write a confession
      </label>
      <textarea
        id="content"
        maxLength={500}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        className="h-32 w-full resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-brand-500"
        placeholder="Share what is on your mind..."
      />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-slate-500">{content.length}/500</p>
        <button
          disabled={submitting}
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
};

export default ConfessionForm;
