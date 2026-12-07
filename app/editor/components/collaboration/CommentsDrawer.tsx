import React, { useState, useRef, useEffect } from 'react';
import { useCollaborationStore } from '../../stores/useCollaborationStore';
import { MessageSquare, X, Send, User, CheckCircle2 } from 'lucide-react';

export function CommentsDrawer() {
  const { isCommentsOpen, toggleComments, comments, addComment, resolveComment } = useCollaborationStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [comments]);

  if (!isCommentsOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    addComment(input.trim(), 'You');
    setInput('');
  };

  return (
    <div className="absolute top-[40px] right-0 bottom-[40px] w-[320px] bg-white border-l border-slate-200 z-40 flex flex-col shadow-2xl animate-in slide-in-from-right-8 duration-300">
      <div className="h-14 border-b border-slate-100 flex items-center justify-between px-4 shrink-0 bg-slate-50">
        <div className="flex items-center gap-2 text-slate-700">
          <MessageSquare className="w-4 h-4" />
          <span className="font-bold text-sm">Comments</span>
        </div>
        <button onClick={toggleComments} className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-200 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {comments.length === 0 ? (
          <div className="text-center text-slate-400 text-sm mt-10">
            No comments yet. Start the conversation!
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className={`flex flex-col gap-2 ${comment.resolved ? 'opacity-50' : ''}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-700">{comment.authorName}</span>
                    <span className="text-[10px] text-slate-400 ml-2">
                      {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
                {!comment.resolved && (
                  <button onClick={() => resolveComment(comment.id)} className="text-slate-300 hover:text-green-500 transition-colors" title="Resolve">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="pl-8 text-sm text-slate-600 leading-relaxed">
                {comment.text}
              </div>
            </div>
          ))
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 border-t border-slate-100 bg-white">
        <form onSubmit={handleSubmit} className="relative flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Add a comment... (use @ to mention)"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 pr-10 text-sm outline-none focus:border-purple-500 resize-none max-h-32 min-h-[44px]"
            rows={1}
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="absolute right-2 bottom-2 w-7 h-7 flex items-center justify-center text-purple-600 hover:bg-purple-50 rounded-lg disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
