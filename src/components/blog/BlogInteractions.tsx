"use client";

import { useState } from "react";
import { Heart, Share2, MessageCircle } from "lucide-react";

interface BlogInteractionsProps {
  initialLikes: number;
  slug: string;
}

export function BlogInteractions({ initialLikes }: BlogInteractionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  function handleLike() {
    if (!liked) {
      setLikes((l) => l + 1);
      setLiked(true);
    }
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: document.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  }

  function handleCommentSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCommentSubmitted(true);
  }

  return (
    <div className="mt-10 border-t border-muis-navy/10 pt-8">
      <div className="flex items-center gap-6">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold ${
            liked ? "bg-muis-error/10 text-muis-error" : "hover:bg-muis-off-white text-muis-navy"
          }`}
          aria-label="Like this article"
        >
          <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
          <span className="tabular-nums">{likes}</span>
        </button>
        <button
          onClick={() => setShowComment(!showComment)}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-muis-navy hover:bg-muis-off-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
          aria-label="Comment on this article"
        >
          <MessageCircle className="h-5 w-5" />
          Comment
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-muis-navy hover:bg-muis-off-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
          aria-label="Share this article"
        >
          <Share2 className="h-5 w-5" />
          Share
        </button>
      </div>

      {showComment && (
        <div className="mt-6">
          {commentSubmitted ? (
            <p className="text-muis-success font-medium">
              Thank you! Your comment is pending moderation.
            </p>
          ) : (
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <textarea
                required
                rows={3}
                placeholder="Share your thoughts..."
                className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-muis-gold"
              />
              <button
                type="submit"
                className="rounded-lg bg-muis-navy px-6 py-2 text-sm font-semibold text-white hover:bg-muis-navy-dark"
              >
                Submit Comment
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
