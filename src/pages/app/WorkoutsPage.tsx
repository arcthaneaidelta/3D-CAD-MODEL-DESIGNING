import React, { useState } from 'react';
import { Plus, CalendarDays, CheckCircle2, Clock } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { Modal } from '../../components/ui/Modal';
import type { TrainingSession } from '../../types/stride';

export const WorkoutsPage: React.FC = () => {
  const { sessions, athletes, createSession, toggleSessionComplete } = useStride();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<TrainingSession | null>(null);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<TrainingSession['type']>('Strength');
  const [date, setDate] = useState('2026-12-14');
  const [time, setTime] = useState('10:00');
  const [duration, setDuration] = useState('60');
  const [notes, setNotes] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createSession({
      title: title.trim(),
      type,
      date,
      time,
      durationMinutes: Number(duration) || 60,
      assignedAthleteIds: athletes.slice(0, 6).map((a) => a.id),
      notes: notes || 'Standard squad training block.',
    });
    setTitle('');
    setNotes('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Training sessions</h1>
          <p className="text-sm text-[#858982] mt-1">
            Weekly schedule, squad workload, and session completion
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20362F] text-white text-sm font-medium hover:bg-[#172923] self-start"
        >
          <Plus className="w-4 h-4" /> Schedule session
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sessions.map((ses) => (
          <div
            key={ses.id}
            onClick={() => setSelectedSession(ses)}
            className="bg-white border border-[#E7E6E0] rounded-2xl p-5 hover:border-[#20362F] cursor-pointer transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E7ECE6] text-[#20362F]">
                  {ses.type}
                </span>
                {ses.completed && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4E7A5B]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                  </span>
                )}
              </div>
              <h3 className="text-base font-semibold text-[#292D2B] mt-3">{ses.title}</h3>
              <p className="text-xs text-[#858982] mt-1 line-clamp-2">{ses.notes}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E7E6E0] flex items-center justify-between text-xs text-[#5A5E58]">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5 text-[#858982]" /> {ses.date} · {ses.time}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#858982]" /> {ses.durationMinutes} min
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Session Detail Modal */}
      <Modal
        isOpen={!!selectedSession}
        onClose={() => setSelectedSession(null)}
        title={selectedSession?.title || 'Session Details'}
        subtitle={selectedSession ? `${selectedSession.type} · ${selectedSession.date} at ${selectedSession.time}` : ''}
      >
        {selectedSession && (
          <div className="space-y-4">
            <p className="text-sm text-[#5A5E58]">{selectedSession.notes}</p>
            <div className="p-3.5 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0] text-xs space-y-1">
              <p><strong>Duration:</strong> {selectedSession.durationMinutes} minutes</p>
              <p><strong>Assigned Athletes:</strong> {selectedSession.assignedAthleteIds.length} squad members</p>
              <p><strong>Status:</strong> {selectedSession.completed ? 'Completed' : 'Scheduled'}</p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedSession(null)}
                className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              >
                Close
              </button>
              <button
                onClick={() => {
                  toggleSessionComplete(selectedSession.id);
                  setSelectedSession({ ...selectedSession, completed: !selectedSession.completed });
                }}
                className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium"
              >
                {selectedSession.completed ? 'Mark incomplete' : 'Mark completed'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Session Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Training Session">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Session Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Afternoon Conditioning"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TrainingSession['type'])}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm bg-white"
              >
                <option value="Strength">Strength</option>
                <option value="Endurance">Endurance</option>
                <option value="Speed">Speed</option>
                <option value="Recovery">Recovery</option>
                <option value="Team training">Team training</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Duration (min)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium">
              Schedule
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
