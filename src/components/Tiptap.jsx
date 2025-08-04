import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import PageBreak from '../ext/PageBreak';
import { useEffect, useRef, useState } from 'react';

const Tiptap = () => {
  let isUpdating = false;
  let debounceTimer = null;
  const [pages, setPages] = useState([]);
  const count = useRef(1);
  const editor = useEditor({
    extensions: [
      StarterKit,
      PageBreak,
    ], // define your extension array
    content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
  <p>Aliquam erat volutpat. Duis fringilla, velit at posuere tincidunt,</p>
  <p>Nam sed turpis nec sapien tristique cursus. Morbi sed mauris vel eros congue facilisis a et neque.</p>
  <p>Curabitur in bibendum purus. Aenean a imperdiet nulla. </p>
  <p>Fusce lacinia tellus in tortor gravida, vitae tristique nisl dictum.</p>`, // initial content
  });


  useEffect(() => {
    const html = editor.getHTML();
    setPages(html.split('<hr data-page-break="" contenteditable="false">'));
    editor.on('update', ({ editor }) => {
      const html = editor.getHTML();
      setPages(html.split('<hr data-page-break="" contenteditable="false">'));

      const { doc } = editor.state;
      const nodes = doc.content.content;
      const lastIndex = nodes.length - 1;
      const lastNode = nodes[lastIndex];

      console.log(lastNode.type.name, lastNode.textContent.length);
      if (lastNode.type.name === 'paragraph' && lastNode.textContent.length > 210) {
        const pos = nodes
          .slice(0, lastIndex + 1)
          .reduce((acc, n) => acc + n.nodeSize, 0);

        // Only insert if the next node doesn't exist or is not empty paragraph
        if (lastIndex === nodes.length - 1 || lastNode.textContent.trim().length > 0) {
          editor
            .chain()
            .insertContentAt(pos, '<p></p>')
            .focus('end')
            .run();
        }
      }
    });
    const targetDiv = document.getElementsByClassName('ProseMirror')[0];
    let maxHeight = 730;
    const observer = new MutationObserver((mutationsList, observer) => {
      for (const mutation of mutationsList) {
        console.log(mutation.type, mutation.target.childNodes.length, (maxHeight / 16));
        if (mutation.type === 'childList' && mutation.target.childNodes.length > (maxHeight / 16)) {
          maxHeight += 730;
          console.log("break");
          editor?.chain().focus().insertPageBreak().run();
          editor
            .chain()
            .focus('end')
            .run();
        }
      }
    });
    const config = { childList: true };
    observer.observe(targetDiv, config);


  }, []);
  return (
    <>
      <div className="div-button no-print">
        <button className='print-btn' onClick={() => window.print()}>🖨️ Print</button>
        <button
          className='break-btn'
          onClick={() => {
            editor?.chain().focus().insertPageBreak().run()
          }}
        >
          Insert Page Break
        </button>
      </div>
      <div className='main-body'>
        <div className="editor-wrapper no-print">
          <EditorContent editor={editor} />
        </div>
        <div className='preview'>
          {pages.map((pageHtml, i) => (
            <div key={i} className="editor-wrapper" dangerouslySetInnerHTML={{ __html: pageHtml }} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Tiptap;