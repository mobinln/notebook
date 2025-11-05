"use client";

import { useState, useEffect } from "react";
import { Save, Eye, Edit, ArrowRight, ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function NotePage() {
  const [noteContent, setNoteContent] = useState("");
  const [isEditing, setIsEditing] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [direction, setDirection] = useState("rtl");

  useEffect(() => {
    async function fetchNote() {
      const resp = await fetch("/api/note");
      const json = await resp.json();

      setNoteContent(json.content);
    }

    fetchNote();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);

    const formData = new FormData();
    formData.append("note", noteContent);

    await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Notebook</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-primary-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
            >
              {isEditing ? (
                <>
                  <Eye className="w-4 h-4" />
                  Preview
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4" />
                  Edit
                </>
              )}
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-secondary transition-colors duration-200 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <button
          className="mb-2 flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
          onClick={() => setDirection((p) => (p === "ltr" ? "rtl" : "ltr"))}
        >
          {direction === "ltr" ? <ArrowRight /> : <ArrowLeft />}
        </button>

        {isEditing ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-border overflow-hidden">
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write your note here... You can use markdown syntax:&#10;# Headings&#10;- Bullet points&#10;**Bold** and *italic*"
                className="w-full h-96 bg-input text-foreground border-0 rounded-none p-6 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset resize-none font-mono text-sm"
                style={{
                  direction: direction === "ltr" ? "ltr" : "rtl",
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Supports markdown: headings (#), bullet lists (-), bold (**),
              italic (*), and more
            </p>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg p-8 min-h-96">
            {noteContent ? (
              <div
                className="markdown prose prose-invert max-w-none"
                style={{
                  direction: direction === "ltr" ? "ltr" : "rtl",
                }}
              >
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-3xl font-bold text-primary mb-4 mt-6">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-2xl font-bold text-primary mb-3 mt-5">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-xl font-bold text-primary mb-2 mt-4">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="text-foreground/90 mb-3 leading-relaxed">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc list-inside ml-2 space-y-2 mb-4">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal list-inside ml-2 space-y-2 mb-4">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="text-foreground/90 marker:text-accent">
                        {children}
                      </li>
                    ),
                    code: ({ children }) => (
                      <code className="bg-muted px-2 py-1 rounded text-sm font-mono text-accent">
                        {children}
                      </code>
                    ),
                    a: ({ children, href }) => (
                      <a href={href} className="text-primary hover:underline">
                        {children}
                      </a>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-primary pl-4 py-1 mb-4 text-muted-foreground italic">
                        {children}
                      </blockquote>
                    ),
                  }}
                >
                  {noteContent}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-12">
                Your note is empty. Click Edit to start writing.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
