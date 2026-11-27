import React, { useState } from 'react';
import { AnnotationStep } from '../../types';
import { X, Sparkles, Check, Edit2 } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

interface EditAnnotationModalProps {
  step: AnnotationStep | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedStep: AnnotationStep) => void;
}

export const EditAnnotationModal: React.FC<EditAnnotationModalProps> = ({
  step,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen || !step) return null;

  const [title, setTitle] = useState(step.title);
  const [timestamp, setTimestamp] = useState(step.timestamp);
  const [duration, setDuration] = useState(step.duration);
  const [mathFormula, setMathFormula] = useState(step.mathFormula || '');
  const [description, setDescription] = useState(step.stepDescription);
  const [stepType, setStepType] = useState(step.type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...step,
      title,
      timestamp: Number(timestamp),
      duration: Number(duration),
      mathFormula,
      stepDescription: description,
      type: stepType
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white border border-brand-border rounded-pw-lg max-w-lg w-full p-6 shadow-xl relative space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-brand-textSecondary hover:text-brand-textPrimary hover:bg-brand-bg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-pw bg-brand-lavender text-brand-purple flex items-center justify-center">
            <Edit2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-heading font-extrabold text-base text-brand-textPrimary">
              Edit Handwritten Step
            </h3>
            <p className="text-xs text-brand-textSecondary">
              Adjust equation formula, timestamp, or narration trigger
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-brand-textPrimary mb-1">
              Step Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                Timestamp (seconds)
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={timestamp}
                onChange={(e) => setTimestamp(parseFloat(e.target.value) || 0)}
                className="w-full text-xs px-3 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                Writing Duration (s)
              </label>
              <input
                type="number"
                min={1}
                max={15}
                step={0.5}
                value={duration}
                onChange={(e) => setDuration(parseFloat(e.target.value) || 3)}
                className="w-full text-xs px-3 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-textPrimary mb-1">
              Mathematical Formula / Equation Text
            </label>
            <textarea
              rows={2}
              value={mathFormula}
              onChange={(e) => setMathFormula(e.target.value)}
              placeholder="e.g. T = (2 u_y) / g = 4 seconds"
              className="w-full font-handwriting text-base px-3 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-textPrimary mb-1">
              Teacher Explanation / Voice Notes
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <PrimaryButton type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </PrimaryButton>
            <PrimaryButton type="submit" variant="primary" size="sm" icon={<Check className="w-3.5 h-3.5" />}>
              Save Changes
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};
