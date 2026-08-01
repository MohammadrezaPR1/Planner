import { useEffect, useState, FormEvent } from 'react';
import { useNotesStore } from '../../store/notesStore';
import { Plus, Search, FileText } from 'lucide-react';
import clsx from 'clsx';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Underline from '@tiptap/extension-underline';
import Toolbar from '../editor/Toolbar';
import Modal from '../ui/Modal';

export default function NotesList() {
  const { notes, loadNotes, addNote, deleteNote, updateNote } = useNotesStore();
  const [search, setSearch] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'شروع به نوشتن کنید...' }),
      TextStyle,
      Color,
      Underline,
    ],
    content: selectedNote?.content || '',
    onUpdate: ({ editor }) => {
      if (selectedNoteId) {
        updateNote(selectedNoteId, { content: editor.getHTML() });
      }
    },
  });

  useEffect(() => {
    if (editor && selectedNote) {
      if (editor.getHTML() !== selectedNote.content) {
        editor.commands.setContent(selectedNote.content);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedNote?.id, selectedNote?.content, editor]);

  const filteredNotes = notes.filter(n => n.title.includes(search) || n.content.includes(search));

  const handleCreateNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!modalTitle.trim()) return;
    
    const newNote = await addNote({ title: modalTitle, content: '', tags: [] });
    if (newNote) {
      setSelectedNoteId(newNote.id);
    }
    setModalTitle('');
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex gap-6 animate-in fade-in duration-500">
      {/* Sidebar List */}
      <div className="w-80 flex flex-col bg-bg-secondary rounded-xl border border-border-subtle overflow-hidden flex-shrink-0">
        <div className="p-4 border-b border-border-subtle flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">یادداشت‌ها</h2>
            <button onClick={() => { setModalTitle(''); setIsModalOpen(true); }} className="p-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو..."
              className="w-full bg-bg-primary border border-border-default rounded-xl px-3 md:px-4 py-3 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm text-text-primary outline-none focus:border-accent-primary transition-colors"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-8 text-text-muted text-sm">موردی یافت نشد.</div>
          ) : (
            filteredNotes.map(note => (
              <button 
                key={note.id}
                onClick={() => setSelectedNoteId(note.id)}
                className={clsx(
                  "w-full text-right p-3 rounded-lg transition-colors flex items-start gap-3",
                  selectedNoteId === note.id ? "bg-accent-glow text-accent-primary" : "hover:bg-bg-primary text-text-secondary"
                )}
              >
                <FileText className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="min-w-0 w-full">
                  <div className="font-medium text-sm truncate text-text-primary">{note.title || 'بدون عنوان'}</div>
                  <div className="text-xs text-text-muted truncate mt-1">{note.content.replace(/<[^>]*>?/gm, '').substring(0, 50) || 'بدون محتوا...'}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 bg-bg-primary rounded-xl border border-border-subtle p-6 flex flex-col overflow-hidden">
        {selectedNote ? (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4 mb-4">
              <input 
                type="text" 
                value={selectedNote.title}
                onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
                className="text-2xl font-bold bg-transparent border-none focus:outline-none w-full"
                placeholder="عنوان یادداشت..."
              />
              <button onClick={() => { deleteNote(selectedNote.id); setSelectedNoteId(null); }} className="text-danger text-sm hover:underline shrink-0">حذف</button>
            </div>
            
            <div className="flex-1 flex flex-col min-h-0 bg-bg-secondary/30 rounded-xl border border-border-subtle relative overflow-hidden">
              <Toolbar editor={editor} />
              <div className="flex-1 overflow-y-auto p-4 prose prose-invert max-w-none prose-p:leading-relaxed focus:outline-none custom-scrollbar">
                <EditorContent editor={editor} className="min-h-full" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-text-muted">
            یک یادداشت انتخاب کنید یا یادداشت جدیدی بسازید
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="ایجاد یادداشت جدید"
      >
        <form onSubmit={handleCreateNote} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">عنوان یادداشت</label>
            <input 
              autoFocus
              type="text" 
              value={modalTitle}
              onChange={(e) => setModalTitle(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary"
              placeholder="مثلا: نکات مهم جلسه امروز..." 
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg text-sm text-text-muted hover:bg-bg-secondary">
              انصراف
            </button>
            <button type="submit" className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-sm font-medium">
              ذخیره یادداشت
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
