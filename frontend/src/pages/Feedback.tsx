import { useEffect, useRef, useState, type FormEvent } from "react";
import { Trash2, Pencil, Check, X } from "lucide-react";
import TagIcon from "../components/TagIcon";
import { useAvatar } from "../hooks/useAvatar";
import CTAButton from "../components/CTAButton";
import UserAvatar from "../components/UserAvatar";
import { readStorage, writeStorage } from "../utils/storage";
import type { FeedbackEntry, FeedbackForm } from "../types";
import styles from "./Feedback.module.css";

const FEEDBACK_KEY = "planflow_feedback";

const initialForm: FeedbackForm = { name: "", rating: 5, message: "" };

const reactionOptions = [
  { value: 1, emoji: "😔", label: "Bad" },
  { value: 3, emoji: "🙂", label: "Decent" },
  { value: 5, emoji: "😍", label: "Love it!" },
];

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function getReactionTag(rating: number): {
  label: string;
  emoji: string;
  className: string;
} {
  if (rating >= 5)
    return { label: "Love it!", emoji: "🔥", className: "tagLove" };
  if (rating >= 3)
    return { label: "Decent", emoji: "🙂", className: "tagDecent" };
  return { label: "Bad", emoji: "👎", className: "tagBad" };
}

export default function FeedbackPage() {
  const { uploadAvatar } = useAvatar();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FeedbackForm>(initialForm);
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>(() =>
    readStorage<FeedbackEntry[]>(FEEDBACK_KEY, []),
  );

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMessage, setEditMessage] = useState("");
  const [editRating, setEditRating] = useState(5);

  const formReactionOptions = [
    {
      value: 1,
      emoji: "👎",
      label: "Bad",
      typeClass: styles.reactionTypeBad,
      activeClass: styles.reactionActiveBad,
    },
    {
      value: 3,
      emoji: "🙂",
      label: "Decent",
      typeClass: styles.reactionTypeDecent,
      activeClass: styles.reactionActiveDecent,
    },
    {
      value: 5,
      emoji: "🔥",
      label: "Love it!",
      typeClass: styles.reactionTypeLove,
      activeClass: styles.reactionActiveLove,
    },
  ];

  const displayName = form.name.trim() || "Guest";

  useEffect(() => {
    writeStorage(FEEDBACK_KEY, feedbackList);
  }, [feedbackList]);

  const startEdit = (entry: FeedbackEntry) => {
    setEditingId(entry.id);
    setEditMessage(entry.message);
    setEditRating(entry.rating);
  };

  const cancelEdit = () => setEditingId(null);

  const saveEdit = (id: string) => {
    setFeedbackList((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, message: editMessage.trim(), rating: editRating }
          : entry,
      ),
    );
    setEditingId(null);
  };

  const onDelete = (id: string) =>
    setFeedbackList((prev) => prev.filter((entry) => entry.id !== id));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const message = form.message.trim();
    if (!message) return;

    setFeedbackList((prev) => [
      {
        id: crypto.randomUUID(),
        name: displayName,
        rating: form.rating,
        message,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setForm({ ...initialForm, name: form.name });
  };

  return (
    <section className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.badge}>
          <TagIcon icon="⭐" size={18} /> Your reviews
        </div>
        <h2 className={styles.heroTitle}>
          What do you think of <span className={styles.brand}>PlanFlow</span>?
        </h2>
        <p className={styles.heroSubtitle}>
          Your reviews are saved in this browser, only you can see them
        </p>
        <CTAButton
          onClick={() =>
            document
              .querySelector("form")
              ?.scrollIntoView({ behavior: "smooth", block: "end" })
          }
        >
          Share your experience
        </CTAButton>
      </header>

      <aside className={styles.feed}>
        {!feedbackList.length && (
          <p className={styles.empty}>No reviews yet 😄 Write the first one ✨</p>
        )}

        {feedbackList.length > 0 && (
          <div className={styles.list}>
            {feedbackList.map((entry) => {
              const reaction = getReactionTag(entry.rating);
              const isEditing = editingId === entry.id;

              return (
                <article key={entry.id} className={styles.card}>
                  <UserAvatar
                    name={entry.name}
                    size={40}
                    isCurrentUser
                  />
                  <div className={styles.cardContent}>
                    <div className={styles.cardMeta}>
                      <div className={styles.cardInfo}>
                        <strong className={styles.cardName}>
                          {entry.name}
                        </strong>
                        <span className={styles.cardDate}>
                          {formatDate(entry.createdAt)}
                        </span>
                      </div>
                      {!isEditing && (
                        <div className={styles.cardActions}>
                          <button
                            type="button"
                            className={styles.editBtn}
                            onClick={() => startEdit(entry)}
                            aria-label="Edit feedback"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className={styles.deleteBtn}
                            onClick={() => onDelete(entry.id)}
                            aria-label="Delete feedback"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                      {!isEditing && (
                        <span
                          className={`${styles.reactionTag} ${styles[reaction.className]}`}
                        >
                          <TagIcon icon={reaction.emoji} size={20} />
                          {reaction.label}
                        </span>
                      )}
                    </div>

                    {isEditing ? (
                      <div className={styles.editArea}>
                        <div className={styles.editRatingRow}>
                          {reactionOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              className={`${styles.editRatingBtn} ${editRating === opt.value ? styles.editRatingActive : ""}`}
                              onClick={() => setEditRating(opt.value)}
                            >
                              {opt.emoji} {opt.label}
                            </button>
                          ))}
                        </div>
                        <textarea
                          className={styles.editTextarea}
                          value={editMessage}
                          onChange={(e) => setEditMessage(e.target.value)}
                          rows={3}
                          autoFocus
                        />
                        <div className={styles.editActions}>
                          <button
                            type="button"
                            className={styles.saveBtn}
                            onClick={() => saveEdit(entry.id)}
                            disabled={!editMessage.trim()}
                          >
                            <Check size={14} />
                            Save
                          </button>
                          <button
                            type="button"
                            className={styles.cancelBtn}
                            onClick={cancelEdit}
                          >
                            <X size={14} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className={styles.cardMessage}>{entry.message}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </aside>

      <form onSubmit={onSubmit} className={styles.form}>
        <div className={styles.authorCard}>
          <div className={styles.authorMain}>
            <UserAvatar
              name={displayName}
              size={44}
              isCurrentUser
              showEditOverlay
              onClick={() => avatarInputRef.current?.click()}
            />
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadAvatar(file);
                e.target.value = "";
              }}
            />
            <div className={styles.authorMeta}>
              <div className={styles.authorNameRow}>
                <h2>
                  {displayName}
                </h2>
                <span className={styles.authorDate}>
                  {new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }).format(new Date())}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.authorActions}>
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => setForm(initialForm)}
              aria-label="Clear form"
            >
              <Trash2 size={15} />
            </button>
            <p className={styles.rateTitle}>Rate your experience</p>
            <div className={styles.reactionGroup}>
              {formReactionOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, rating: option.value }))
                  }
                  className={`${styles.reactionButton} ${option.typeClass} ${form.rating === option.value ? option.activeClass : ""}`}
                >
                  <TagIcon icon={option.emoji} size={18} />
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.row}>
          <label>
            Name *
            <input
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
          </label>
        </div>

        <label className={styles.message}>
          <textarea
            className={styles.messageArea}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            rows={6}
            placeholder="Share your thoughts..."
            required
          />
        </label>

        <div className={styles.submitRow}>
          <button className={styles.submit} type="submit">
            Save review
          </button>
        </div>
      </form>
    </section>
  );
}
