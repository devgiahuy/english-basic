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
      stream.current?.getTracks().forEach(track=>track.stop());
      if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    };
  }, []);
  function clear() {
    if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    currentUrl.current = ''; setUrl('');
  }
  async function start() {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setError('Trình duyệt không hỗ trợ ghi âm. Bạn vẫn có thể luyện nói trực tiếp.'); return; }
    setStarting(true);
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active.current) { media.getTracks().forEach(track=>track.stop()); return; }
      stream.current = media;
      const instance = new MediaRecorder(media);
      const chunks: Blob[] = [];
      instance.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      instance.onstop = () => {
        media.getTracks().forEach(track=>track.stop());
        if (!active.current) return;
        setRecording(false);
        if (chunks.length) {
          clear(); currentUrl.current = URL.createObjectURL(new Blob(chunks, { type: instance.mimeType || 'audio/webm' }));
          setUrl(currentUrl.current);
        }
      };
      instance.onerror = () => { media.getTracks().forEach(track=>track.stop()); if (active.current) { setRecording(false); setError('Không thể hoàn tất ghi âm.'); } };
      recorder.current = instance;
      instance.start();
      setRecording(true);
    } catch { stream.current?.getTracks().forEach(track=>track.stop()); if (active.current) setError('Không thể truy cập micro. Hãy kiểm tra quyền truy cập hoặc luyện nói trực tiếp.'); }
    finally { if (active.current) setStarting(false); }
  }
  return <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="font-semibold text-sm">Ghi âm để tự nghe lại</p><p className="text-xs leading-5 text-slate-500">Không bắt buộc. Bản ghi chỉ tồn tại trên trang này, không được gửi lên server.</p><div className="flex flex-wrap gap-2">{recording ? <button type="button" onClick={()=>recorder.current?.stop()} className="flex items-center gap-2 rounded-lg bg-red-700 px-3 py-2 text-sm font-medium text-white"><Square size={15}/> Dừng ghi âm</button> : <button type="button" disabled={starting} onClick={()=>void start()} className="flex items-center gap-2 rounded-lg border border-teal-300 bg-white px-3 py-2 text-sm font-medium text-teal-800 disabled:opacity-50"><Mic size={17}/> {starting ? 'Đang mở micro...' : 'Bắt đầu ghi âm'}</button>}{url && !recording && <button type="button" onClick={clear} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"><Trash2 size={15}/> Xóa bản ghi</button>}</div>{url && !recording && <audio controls src={url} className="w-full max-w-md"/>}{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</div>;
}
