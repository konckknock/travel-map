import { useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';

interface Props {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function DocumentEditor({ content, onChange, placeholder }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: placeholder || '开始记录你的旅行故事...',
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  const toggleBold = useCallback(() => editor?.chain().focus().toggleBold().run(), [editor]);
  const toggleItalic = useCallback(() => editor?.chain().focus().toggleItalic().run(), [editor]);
  const toggleHeading = useCallback(() => editor?.chain().focus().toggleHeading({ level: 2 }).run(), [editor]);
  const toggleBulletList = useCallback(() => editor?.chain().focus().toggleBulletList().run(), [editor]);
  const toggleBlockquote = useCallback(() => editor?.chain().focus().toggleBlockquote().run(), [editor]);

  if (!editor) return null;

  const Button = ({ onClick, active, label }: { onClick: () => void; active: boolean; label: string }) => (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        active ? 'bg-amber-100 text-amber-700' : 'text-gray-500 hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <div className="flex gap-1 px-3 py-2 border-b border-gray-100 bg-gray-50/50">
        <Button onClick={toggleBold} active={editor.isActive('bold')} label="B" />
        <Button onClick={toggleItalic} active={editor.isActive('italic')} label="I" />
        <Button onClick={toggleHeading} active={editor.isActive('heading')} label="H2" />
        <Button onClick={toggleBulletList} active={editor.isActive('bulletList')} label="列表" />
        <Button onClick={toggleBlockquote} active={editor.isActive('blockquote')} label="引用" />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
