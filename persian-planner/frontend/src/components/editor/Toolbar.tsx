import { Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
} from 'lucide-react';
import clsx from 'clsx';

export default function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) {
    return null;
  }

  const toggleCommand = (command: () => void, isActive: boolean) => {
    return (
      <button
        onClick={() => command()}
        className={clsx(
          'p-1.5 rounded hover:bg-bg-tertiary transition-colors',
          isActive ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary'
        )}
      >
        {/* Children will be passed by caller */}
      </button>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border-subtle p-2 bg-bg-secondary/50 rounded-t-xl sticky top-0 z-10 backdrop-blur-sm">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('bold') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Bold"
      >
        <Bold className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('italic') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Italic"
      >
        <Italic className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('underline') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Underline"
      >
        <UnderlineIcon className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('strike') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Strikethrough"
      >
        <Strikethrough className="w-4 h-4" />
      </button>
      
      <div className="w-px h-5 bg-border-subtle mx-1"></div>

      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('heading', { level: 1 }) ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Heading 1"
      >
        <Heading1 className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('heading', { level: 2 }) ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Heading 2"
      >
        <Heading2 className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('heading', { level: 3 }) ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Heading 3"
      >
        <Heading3 className="w-4 h-4" />
      </button>

      <div className="w-px h-5 bg-border-subtle mx-1"></div>

      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('bulletList') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Bullet List"
      >
        <List className="w-4 h-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={clsx('p-1.5 rounded transition-colors', editor.isActive('orderedList') ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:bg-bg-tertiary')}
        title="Ordered List"
      >
        <ListOrdered className="w-4 h-4" />
      </button>

      <div className="w-px h-5 bg-border-subtle mx-1"></div>

      <input
        type="color"
        onInput={(event) => editor.chain().focus().setColor((event.target as HTMLInputElement).value).run()}
        value={editor.getAttributes('textStyle').color || '#f0f0f5'}
        className="w-6 h-6 p-0 border-0 rounded cursor-pointer bg-transparent"
        title="Text Color"
      />
    </div>
  );
}
