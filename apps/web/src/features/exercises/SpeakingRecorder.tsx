import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';

// Recording is optional and stays in this page's memory. No upload or persistence.
export function SpeakingRecorder() {
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const currentUrl = useRef('');
  const active = useRef(true);
  const [recording, setRecording] = useState(false);
  const [starting, setStarting] = useState(false);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      if (recorder.current?.state === 'recording') recorder.current.stop();
      stream.current?.getTracks().forEach((track) => track.stop());
      if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    };
  }, []);

  function clear() {
    if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    currentUrl.current = '';
    setUrl('');
  }

  async function start() {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Trình duyệt không hỗ trợ ghi âm. Bạn vẫn có thể luyện nói trực tiếp.');
      return;
    }
    setStarting(true);
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active.current) {
        media.getTracks().forEach((track) => track.stop());
        return;
      }
      stream.current = media;
      const instance = new MediaRecorder(media);
      const chunks: Blob[] = [];
      instance.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      instance.onstop = () => {
        media.getTracks().forEach((track) => track.stop());
        if (!active.current) return;
        setRecording(false);
        if (chunks.length) {
          clear();
          currentUrl.current = URL.createObjectURL(
            new Blob(chunks, { type: instance.mimeType || 'audio/webm' }),
          );
          setUrl(currentUrl.current);
        }
      };
      instance.onerror = () => {
        media.getTracks().forEach((track) => track.stop());
        if (active.current) {
          setRecording(false);
          setError('Không thể hoàn tất ghi âm.');
        }
      };
      recorder.current = instance;
      instance.start();
      setRecording(true);
    } catch {
      stream.current?.getTracks().forEach((track) => track.stop());
      if (active.current) {
        setError('Không thể truy cập micro. Hãy kiểm tra quyền truy cập hoặc luyện nói trực tiếp.');
      }
    } finally {
      if (active.current) setStarting(false);
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#dce6e0] bg-[#f7faf8] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Ghi âm để tự nghe lại</p>
        {recording && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
            <span className="size-2 animate-pulse rounded-full bg-red-600" /> Đang ghi âm
          </span>
        )}
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Tùy chọn hỗ trợ luyện nói. Bản ghi chỉ lưu tạm trên trang hiện tại, không tải lên máy chủ.
      </p>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {recording ? (
          <button
            type="button"
            onClick={() => recorder.current?.stop()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            <Square size={15} /> Dừng ghi âm
          </button>
        ) : (
          <button
            type="button"
            disabled={starting}
            onClick={() => void start()}
            className="btn-secondary"
          >
            <Mic size={17} className="text-teal-700" />
            {starting ? 'Đang mở micro...' : 'Bắt đầu ghi âm'}
          </button>
        )}

        {url && !recording && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 size={15} /> Xóa bản ghi
          </button>
        )}
      </div>

      {url && !recording && <audio controls src={url} className="mt-1 w-full max-w-md" />}
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700 sm:text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
