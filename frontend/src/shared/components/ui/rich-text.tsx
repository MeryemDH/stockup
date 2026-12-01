/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { useTranslation } from 'react-i18next';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from './button';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type RichTextEditorProps ={
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  dir?: 'ltr' | 'rtl';
  maxLength?: number;
  error?: string;
  readOnly?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

export function RichTextEditor({
  value,
  onChange,
  placeholder,
  dir,
  maxLength,
  error,
  readOnly
}: RichTextEditorProps) {
  const { i18n } = useTranslation();
  const [characterCount, setCharacterCount] = useState(0);
  const placeholderRef = useRef(placeholder ?? '');

  useEffect(() => {
    placeholderRef.current = placeholder ?? '';
  }, [placeholder]);

  const editor = useEditor({
    editable: !readOnly,
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: () => placeholderRef.current
      }),
      ...(maxLength ? [CharacterCount.configure({ limit: maxLength })] : [])
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'tiptap-editor',
        dir: dir ?? 'ltr'
      }
    },
    onUpdate: ({ editor: e }) => {
      onChange(e.getHTML());
      setCharacterCount(e.storage.characterCount?.characters?.() ?? 0);
    }
  });

  useEffect(() => {
    if (!editor) return;
    const nextDir = dir ?? 'ltr';
    editor.view.dom.setAttribute('dir', nextDir);
    editor.view.dom.style.direction = nextDir;
    editor.view.dom.style.textAlign = nextDir === 'rtl' ? 'right' : 'left';
  }, [editor, dir]);

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '');
    }

    if (editor) {
      setCharacterCount(editor.storage.characterCount?.characters?.() ?? 0);
    }
  }, [editor, value]);

  useEffect(() => {
    if (!editor) return;
    editor.view.dispatch(editor.state.tr);
  }, [editor, placeholder]);

  if (!editor) return null;

  const tools = [
    {
      icon: Bold,
      action: () => editor.chain().focus().toggleBold().run(),
      active: editor.isActive('bold'),
      label: i18n.t('editor.bold')
    },
    {
      icon: Italic,
      action: () => editor.chain().focus().toggleItalic().run(),
      active: editor.isActive('italic'),
      label: i18n.t('editor.italic')
    },
    null,
    {
      icon: Heading2,
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      active: editor.isActive('heading', { level: 2 }),
      label: i18n.t('editor.h2')
    },
    {
      icon: Heading3,
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      active: editor.isActive('heading', { level: 3 }),
      label: i18n.t('editor.h3')
    },
    null,
    {
      icon: List,
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: editor.isActive('bulletList'),
      label: i18n.t('editor.bulletList')
    },
    {
      icon: ListOrdered,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: editor.isActive('orderedList'),
      label: i18n.t('editor.orderedList')
    },
    {
      icon: Quote,
      action: () => editor.chain().focus().toggleBlockquote().run(),
      active: editor.isActive('blockquote'),
      label: i18n.t('editor.blockquote')
    },
    null,
    {
      icon: Undo2,
      action: () => editor.chain().focus().undo().run(),
      active: false,
      label: i18n.t('editor.undo')
    },
    {
      icon: Redo2,
      action: () => editor.chain().focus().redo().run(),
      active: false,
      label: i18n.t('editor.redo')
    }
  ];
/************************************RENDERING*********************************** */
  return (
    <div
      data-invalid={!!error}
      className="rounded-xl border border-border bg-(--background) overflow-hidden transition-colors focus-within:border-amber-500"
      style={{ borderColor: error ? 'var(--destructive)' : undefined }}
    >
      {!readOnly && (
        <div className="flex items-center flex-wrap gap-0.5 px-2.5 py-2 border-b border-border bg-(--card)">
          {tools.map((tool, i) => {
            if (!tool)
              return <span key={i} className="w-px h-5 bg-border mx-1" />;
            const Icon = tool.icon;
            return (
              <Button
                key={i}
                type="button"
                onClick={tool.action}
                title={tool.label}
                className="rounded-md px-2 py-1 text-[13px] transition-all"
                style={{
                  background: tool.active
                    ? 'var(--badge-active-bg)'
                    : 'transparent',
                  color: tool.active
                    ? 'var(--primary)'
                    : 'var(--muted-foreground)',
                  fontWeight: tool.active ? 700 : 400
                }}
              >
                <Icon className="h-4 w-4" />
              </Button>
            );
          })}
        </div>
      )}

      <EditorContent
        editor={editor}
        className="min-h-30 px-3.5 py-3 text-sm "
        
        style={{
          direction: dir ?? 'ltr',
          fontFamily:
            dir === 'rtl' ? "'Noto Sans Arabic', var(--font)" : 'var(--font)'
        }}
      />

      {maxLength && (
        <div
          className="px-3 pb-2 text-right text-[11px]"
          style={{
            color:
              characterCount > maxLength * 0.9
                ? 'var(--warning)'
                : 'var(--muted-foreground)'
          }}
        >
          {characterCount} / {maxLength}
        </div>
      )}
    </div>
  );
}
