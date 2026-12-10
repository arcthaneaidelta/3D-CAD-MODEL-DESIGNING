import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Send } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';
import { Modal } from '../../components/ui/Modal';

export const TeamFeedPage: React.FC = () => {
  const { activities, athletes, role, toggleLikeActivity, addCommentActivity, shareAchievement } = useStride();
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [shareOpen, setShareOpen] = useState(false);

  const [shareTitle, setShareTitle] = useState('');
  const [shareDesc, setShareDesc] = useState('');
  const [shareBadge, setShareBadge] = useState('New PB');

  const handleComment = (id: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[id]?.trim();
    if (!text) return;
    addCommentActivity(id, text);
    setCommentInputs((prev) => ({ ...prev, [id]: '' }));
  };

  const handleShare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shareTitle.trim()) return;
    shareAchievement({
      athleteId: role === 'athlete' ? 'ath-1' : athletes[0].id,
      title: shareTitle.trim(),
      description: shareDesc.trim() || 'Shared from STRIDE performance workspace.',
      metricBadge: shareBadge || 'Milestone',
    });
    setShareTitle('');
    setShareDesc('');
    setShareOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Team activity &amp; feed</h1>
          <p className="text-sm text-[#858982] mt-1">
            Celebrate personal bests, completed goals, and squad milestones
          </p>
        </div>
        <button
          onClick={() => setShareOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] self-start"
        >
          <Share2 className="w-4 h-4" /> Share achievement
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((act) => (
          <div key={act.id} className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <AthleteAvatar name={act.athleteName} size="md" />
                <div>
                  <p className="text-sm font-semibold text-[#292D2B]">{act.athleteName}</p>
                  <p className="text-xs text-[#858982]">
                    {act.athletePosition} · {act.timestamp}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E7ECE6] text-[#20362F]">
                {act.metricBadge}
              </span>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#292D2B]">{act.title}</h3>
              <p className="text-sm text-[#5A5E58] mt-1">{act.description}</p>
            </div>

            <div className="pt-3 border-t border-[#E7E6E0] flex items-center gap-6 text-xs text-[#5A5E58]">
              <button
                onClick={() => toggleLikeActivity(act.id)}
                className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                  act.likedByMe ? 'text-[#A65D4E]' : 'hover:text-[#20362F]'
                }`}
              >
                <Heart className={`w-4 h-4 ${act.likedByMe ? 'fill-[#A65D4E]' : ''}`} />
                <span className="tabular-nums">{act.likes}</span>
              </button>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4" />
                <span className="tabular-nums">{act.comments.length}</span>
              </span>
            </div>

            {act.comments.length > 0 && (
              <div className="space-y-2 pt-2">
                {act.comments.map((c) => (
                  <div key={c.id} className="px-3.5 py-2 rounded-xl bg-[#F5F4EF] text-xs">
                    <span className="font-semibold text-[#292D2B]">{c.author}: </span>
                    <span className="text-[#5A5E58]">{c.text}</span>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={(e) => handleComment(act.id, e)} className="flex gap-2">
              <input
                type="text"
                value={commentInputs[act.id] || ''}
                onChange={(e) =>
                  setCommentInputs((prev) => ({ ...prev, [act.id]: e.target.value }))
                }
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 rounded-xl border border-[#E7E6E0] bg-[#F5F4EF]/50 text-xs focus:outline-none focus:border-[#20362F]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#20362F] text-white hover:bg-[#172923]"
                aria-label="Post comment"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ))}
      </div>

      <Modal isOpen={shareOpen} onClose={() => setShareOpen(false)} title="Share Achievement">
        <form onSubmit={handleShare} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Achievement Title
            </label>
            <input
              required
              type="text"
              value={shareTitle}
              onChange={(e) => setShareTitle(e.target.value)}
              placeholder="e.g. Completed 10km Tempo under 40 min"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Metric Badge
            </label>
            <input
              type="text"
              value={shareBadge}
              onChange={(e) => setShareBadge(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Notes
            </label>
            <textarea
              rows={2}
              value={shareDesc}
              onChange={(e) => setShareDesc(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShareOpen(false)} className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium">
              Post to feed
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
