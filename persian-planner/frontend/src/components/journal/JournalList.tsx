import { useEffect, useState } from 'react';
import { useJournalStore } from '../../store/journalStore';
import { formatPersianDate, isSameDay } from '../../utils/dateUtils';
import { Book, Smile, Battery, Plus, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Underline from '@tiptap/extension-underline';
import Toolbar from '../editor/Toolbar';
import { JournalEntry } from '../../types';

const MOODS = [
  { value: 1, label: 'خیلی بد', emoji: '😢' },
  { value: 2, label: 'بد', emoji: '😞' },
  { value: 3, label: 'معمولی', emoji: '😐' },
  { value: 4, label: 'خوب', emoji: '🙂' },
  { value: 5, label: 'عالی', emoji: '🤩' }
];

const ENERGIES = [
  { value: 1, label: 'خیلی کم', icon: '🔋' },
  { value: 2, label: 'کم', icon: '🪫' },
  { value: 3, label: 'متوسط', icon: '🔋' },
  { value: 4, label: 'زیاد', icon: '🔋' },
  { value: 5, label: 'خیلی زیاد', icon: '⚡' }
];

export default function JournalList() {
  const { entries, loadEntries, addEntry, updateEntry, deleteEntry } = useJournalStore();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  // Find entry for selected date
  const selectedEntry = entries.find(e => isSameDay(e.date, selectedDate));

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'امروزت چطور گذشت؟ افکارت رو بنویس...' }),
      TextStyle,
      Color,
      Underline,
    ],
    content: selectedEntry?.content || '',
    onUpdate: ({ editor }) => {
      if (selectedEntry) {
        updateEntry(selectedEntry.id, { content: editor.getHTML() });
      }
    },
  });

  useEffect(() => {
    if (editor) {
      if (selectedEntry) {
        if (editor.getHTML() !== selectedEntry.content) {
          editor.commands.setContent(selectedEntry.content);
        }
      } else {
        editor.commands.setContent('');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEntry?.id, selectedEntry?.content, editor]);

  const handleCreateToday = async () => {
    if (!selectedEntry) {
      await addEntry({
        date: selectedDate,
        content: '',
        mood: 3,
        energy: 3,
        tags: []
      });
    }
  };

  return (
    <div className="h-full flex gap-6 animate-in fade-in duration-500 max-w-6xl mx-auto w-full">
      
      {/* Sidebar: Entry History */}
      <div className="w-80 flex flex-col bg-bg-secondary rounded-xl border border-border-subtle overflow-hidden flex-shrink-0">
        <div className="p-4 border-b border-border-subtle flex items-center justify-between bg-bg-primary">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Book className="w-5 h-5 text-accent-primary" />
            ژورنال روزانه
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          <button 
            onClick={() => setSelectedDate(new Date())}
            className={clsx(
              "w-full text-right p-3 rounded-lg transition-colors flex flex-col gap-1",
              isSameDay(selectedDate, new Date()) ? "bg-accent-glow text-accent-primary" : "hover:bg-bg-primary text-text-secondary"
            )}
          >
            <div className="font-medium text-sm flex items-center justify-between w-full">
              <span>امروز</span>
              {entries.find(e => isSameDay(e.date, new Date())) && <span className="text-xs bg-success/20 text-success px-1.5 py-0.5 rounded">نوشته شده</span>}
            </div>
            <div className="text-xs opacity-70 persian-number">{formatPersianDate(new Date())}</div>
          </button>
          
          <div className="pt-4 pb-2 px-3 text-xs font-bold text-text-muted">یادداشت‌های گذشته</div>
          
          {entries.filter(e => !isSameDay(e.date, new Date())).length === 0 ? (
            <div className="text-center py-8 text-text-muted text-sm">هیچ یادداشت گذشته‌ای ندارید.</div>
          ) : (
            entries.filter(e => !isSameDay(e.date, new Date())).map(entry => (
              <button 
                key={entry.id}
                onClick={() => setSelectedDate(entry.date)}
                className={clsx(
                  "w-full text-right p-3 rounded-lg transition-colors flex flex-col gap-1",
                  isSameDay(selectedDate, entry.date) ? "bg-accent-glow text-accent-primary" : "hover:bg-bg-primary text-text-secondary"
                )}
              >
                <div className="font-medium text-sm persian-number">{formatPersianDate(entry.date)}</div>
                <div className="text-xs text-text-muted flex items-center gap-2 mt-1">
                  <span>{MOODS.find(m => m.value === entry.mood)?.emoji}</span>
                  <span className="truncate">{entry.content.replace(/<[^>]*>?/gm, '').substring(0, 30) || 'بدون متن...'}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 bg-bg-primary rounded-xl border border-border-subtle flex flex-col overflow-hidden">
        {selectedEntry ? (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Header: Trackers */}
            <div className="p-6 border-b border-border-subtle bg-bg-secondary/50 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold persian-number mb-1">{formatPersianDate(selectedEntry.date)}</h3>
                <p className="text-sm text-text-muted">ژورنال خود را با دقت پر کنید</p>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted flex items-center gap-1">
                    <Smile className="w-3 h-3" /> وضعیت خلق و خو
                  </label>
                  <div className="flex gap-1">
                    {MOODS.map(m => (
                      <button 
                        key={m.value}
                        onClick={() => updateEntry(selectedEntry.id, { mood: m.value as JournalEntry['mood'] })}
                        className={clsx(
                          "w-8 h-8 rounded-full flex items-center justify-center text-lg transition-all",
                          selectedEntry.mood === m.value ? "bg-accent-primary scale-110 shadow-md" : "hover:bg-bg-tertiary grayscale hover:grayscale-0 opacity-50 hover:opacity-100"
                        )}
                        title={m.label}
                      >
                        {m.emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted flex items-center gap-1">
                    <Battery className="w-3 h-3" /> سطح انرژی
                  </label>
                  <div className="flex gap-1">
                    {ENERGIES.map(e => (
                      <button 
                        key={e.value}
                        onClick={() => updateEntry(selectedEntry.id, { energy: e.value as JournalEntry['energy'] })}
                        className={clsx(
                          "w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all",
                          selectedEntry.energy === e.value ? "bg-accent-primary text-white scale-110 shadow-md" : "hover:bg-bg-tertiary opacity-50 hover:opacity-100"
                        )}
                        title={e.label}
                      >
                        {e.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => { deleteEntry(selectedEntry.id); setSelectedDate(new Date()); }}
                className="p-2 text-text-muted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors"
                title="حذف این روز"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            
            {/* Rich Text Editor */}
            <div className="flex-1 flex flex-col min-h-0 bg-bg-secondary/30 relative overflow-hidden">
              <Toolbar editor={editor} />
              <div className="flex-1 overflow-y-auto p-6 prose prose-invert max-w-none prose-p:leading-relaxed focus:outline-none custom-scrollbar">
                <EditorContent editor={editor} className="min-h-full" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-text-muted p-6">
            <Book className="w-16 h-16 opacity-20 mb-4" />
            <p className="mb-4">هنوز برای این روز چیزی ننوشته‌اید.</p>
            <button 
              onClick={handleCreateToday}
              className="flex items-center gap-2 bg-accent-primary hover:bg-accent-secondary text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-accent-glow"
            >
              <Plus className="w-5 h-5" />
              شروع نوشتن ژورنال
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
