import React from 'react';
import { CheckCircle, AlertTriangle, Clock, X } from 'lucide-react';
import { formatDuration } from '../utils/scoring';

interface SubmitConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  answeredCount: number;
  flaggedCount: number;
  unansweredCount: number;
  remainingSeconds: number;
  isDrilling?: boolean;
}

export const SubmitConfirmModal: React.FC<SubmitConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  answeredCount,
  flaggedCount,
  unansweredCount,
  remainingSeconds,
  isDrilling = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in-quick">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Dark Header */}
        <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CheckCircle
              className={`w-5 h-5 ${isDrilling ? 'text-orange-400' : 'text-emerald-400'}`}
            />
            <h3 className="font-bold text-base">Konfirmasi Pengumpulan Ujian</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-slate-600">
            Pastikan Anda telah memeriksa kembali jawaban sebelum mengakhiri sesi{' '}
            <strong className="text-slate-900">
              {isDrilling ? 'Drilling Soal' : 'Tryout CAT TPP'}
            </strong>
            .
          </p>

          {/* 3-Column Summary */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-xl font-extrabold text-emerald-700">{answeredCount}</div>
              <div className="text-[11px] font-semibold text-emerald-800">Dijawab</div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-xl font-extrabold text-amber-700">{flaggedCount}</div>
              <div className="text-[11px] font-semibold text-amber-800">Ragu-ragu</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
              <div className="text-xl font-extrabold text-slate-700">{unansweredCount}</div>
              <div className="text-[11px] font-semibold text-slate-600">Kosong</div>
            </div>
          </div>

          {/* Remaining Time */}
          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
              <Clock className="w-4 h-4 text-slate-500" />
              Sisa Waktu Pengerjaan
            </span>
            <span className="font-mono font-bold text-slate-900 text-sm">
              {formatDuration(remainingSeconds)}
            </span>
          </div>

          {unansweredCount > 0 && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 flex items-start gap-2.5 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Masih ada <strong>{unansweredCount} soal</strong> yang belum dijawab. Soal kosong
                bernilai 0 poin.
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              onClick={onConfirm}
              className={`px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-xs transition-colors cursor-pointer ${
                isDrilling
                  ? 'bg-orange-600 hover:bg-orange-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              Kumpulkan Jawaban
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
