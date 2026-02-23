import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext.jsx";
import { deleteConfession, likeConfession } from "../services/confessionService";
import { toggleFollow } from "../services/userService";

const ConfessionCard = ({ confession, onRefresh }) => {
  const { user, setUser } = useAuth();
  const author = confession?.author;
  const authorId = author?._id;
  const likes = Array.isArray(confession?.likes) ? confession.likes : [];
  const followers = Array.isArray(author?.followers) ? author.followers : [];

  const isOwner = Boolean(authorId && user?.id && authorId === user.id);
  const isLiked = Boolean(user?.id && likes.includes(user.id));
  const isFollowing = Boolean(authorId && user?.following?.includes(authorId));

  const handleLike = async () => {
    try {
      await likeConfession(confession._id);
      onRefresh();
    } catch (_error) {
      toast.error("Could not update like");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteConfession(confession._id);
      toast.success("Confession deleted");
      onRefresh();
    } catch (_error) {
      toast.error("Could not delete confession");
    }
  };

  const handleFollow = async () => {
    if (!authorId) return;

    try {
      const { data } = await toggleFollow(authorId);
      setUser((prev) =>
        prev
          ? {
              ...prev,
              following: data.following
                ? [...(prev.following || []), authorId]
                : (prev.following || []).filter((id) => id !== authorId)
            }
          : prev
      );
      onRefresh();
      toast.success(data.following ? "Now following user" : "Unfollowed user");
    } catch (_error) {
      toast.error("Could not update follow");
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{author?.name || "Unknown user"}</h3>
          <p className="text-xs text-slate-500">
            {new Date(confession.createdAt).toLocaleString()} - {followers.length} followers
          </p>
        </div>

        {!isOwner && authorId && (
          <button
            onClick={handleFollow}
            className="rounded-lg border border-brand-500 px-3 py-1 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </div>

      <p className="mb-4 whitespace-pre-wrap text-slate-700">{confession.content}</p>

      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            isLiked
              ? "bg-rose-100 text-rose-700"
              : "border border-slate-200 text-slate-700 hover:border-rose-200 hover:text-rose-700"
          }`}
        >
          {isLiked ? "Unlike" : "Like"}
        </button>
        <span className="text-sm text-slate-500">{likes.length} likes</span>

        {isOwner && (
          <button
            onClick={handleDelete}
            className="ml-auto rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
          >
            Delete
          </button>
        )}
      </div>
    </motion.article>
  );
};

export default ConfessionCard;
