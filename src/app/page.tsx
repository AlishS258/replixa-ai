"use client";

import { useEffect, useState } from "react";

interface Template {
  id: number;
  title: string;
  content: string;
  tone: string;
}

export default function Home() {
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState("Professional");
  const [reply, setReply] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);

  // Load saved templates
  useEffect(() => {
    const storedTemplates = localStorage.getItem("replixa-templates");

    if (storedTemplates) {
      try {
        setTemplates(JSON.parse(storedTemplates));
      } catch (error) {
        console.error("Failed to load templates:", error);
      }
    }
  }, []);

  // Save templates to localStorage
  useEffect(() => {
    localStorage.setItem(
      "replixa-templates",
      JSON.stringify(templates)
    );
  }, [templates]);

  // Generate AI reply
  const generateReply = async () => {
    if (!message.trim()) return;

    setIsLoading(true);
    setReply("");
    setCopied(false);
    setSaved(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          tone,
          action: "generate",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to generate reply"
        );
      }

      setReply(data.reply);
    } catch (error) {
      console.error("Generation error:", error);

      setReply(
        "Sorry, something went wrong while generating your reply. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Improve existing reply
  const improveReply = async () => {
    if (!reply || isLoading) return;

    setIsLoading(true);
    setCopied(false);
    setSaved(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: reply,
          tone,
          action: "improve",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to improve reply"
        );
      }

      setReply(data.reply);
    } catch (error) {
      console.error("Improve error:", error);

      setReply(
        "Sorry, something went wrong while improving your reply."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Copy reply
  const copyReply = async () => {
    if (!reply) return;

    try {
      await navigator.clipboard.writeText(reply);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // Save reply as template
  const saveTemplate = () => {
    if (!reply) return;

    const title = window.prompt(
      "Give this template a name:",
      `${tone} Reply`
    );

    if (!title?.trim()) return;

    const newTemplate: Template = {
      id: Date.now(),
      title: title.trim(),
      content: reply,
      tone,
    };

    setTemplates((prev) => [newTemplate, ...prev]);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  // Delete one template
  const deleteTemplate = (id: number) => {
    setTemplates((prev) =>
      prev.filter((template) => template.id !== id)
    );
  };

  // Delete all templates
  const clearTemplates = () => {
    if (templates.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all saved templates?"
    );

    if (!confirmed) return;

    setTemplates([]);
  };

  // Use saved template
  const useTemplate = (template: Template) => {
    setReply(template.content);
    setTone(template.tone);
    setShowTemplates(false);
    setCopied(false);
    setSaved(false);
  };

  // Quick templates
  const useQuickTemplate = (type: string) => {
    const examples: Record<string, string> = {
      "Follow-up message":
        "Hi, I wanted to follow up on my previous message and see if you had a chance to review it.",

      "Meeting confirmation":
        "Hi, just confirming our upcoming meeting. Please let me know if the scheduled time still works for you.",

      "Thank you reply":
        "Thank you so much for your message. I really appreciate your time and support.",
    };

    setMessage(examples[type] || "");
  };

  return (
    <main className="min-h-screen bg-[#FFFDF8] text-[#242424]">

      {/* NAVBAR */}
      <nav className="border-b border-[#EEE8DD] bg-[#FFFDF8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B4A] text-lg font-bold text-white shadow-sm">
              R
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                Replixa
              </h1>

              <p className="text-xs text-[#8A857C]">
                AI Reply Assistant
              </p>
            </div>

          </div>

          <button
            onClick={() => setShowTemplates(true)}
            className="flex items-center gap-2 rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-sm font-medium transition hover:border-[#FF6B4A] hover:bg-[#FFF8F4]"
          >
            📚 Saved Templates

            {templates.length > 0 && (
              <span className="rounded-full bg-[#FF6B4A] px-2 py-0.5 text-xs text-white">
                {templates.length}
              </span>
            )}
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-16">

        <div className="max-w-3xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF0EB] px-4 py-2 text-sm font-medium text-[#D94F32]">
            <span>✦</span>
            Write better. Reply faster.
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Turn any message into a
            <span className="text-[#FF6B4A]">
              {" "}thoughtful reply.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#777168]">
            Replixa helps you create polished replies in seconds.
            Choose your tone, generate a response, improve it,
            and save your best replies for later.
          </p>

        </div>

      </section>

      {/* MAIN WORKSPACE */}
      <section className="mx-auto max-w-6xl px-6 pb-20">

        <div className="grid gap-6 lg:grid-cols-2">

          {/* INPUT CARD */}
          <div className="rounded-3xl border border-[#EAE3D8] bg-white p-6 shadow-[0_12px_40px_rgba(80,60,40,0.06)]">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="font-semibold">
                  Original message
                </h3>

                <p className="mt-1 text-sm text-[#918A80]">
                  Paste the message you want to reply to.
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF4D8]">
                💬
              </div>

            </div>

            {/* TEXTAREA */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste an email, DM, or message here..."
              className="h-64 w-full resize-none rounded-2xl border border-[#E8E1D5] bg-[#FFFDFB] p-4 text-sm outline-none transition placeholder:text-[#B0AAA1] focus:border-[#FF6B4A] focus:ring-4 focus:ring-[#FF6B4A]/10"
            />

            {/* CHARACTER COUNT */}
            <div className="mt-2 text-right text-xs text-[#AAA39A]">
              {message.length} characters
            </div>

            {/* TONES */}
            <div className="mt-4">

              <label className="mb-2 block text-sm font-medium">
                Choose tone
              </label>

              <div className="flex flex-wrap gap-2">

                {[
                  "Professional",
                  "Friendly",
                  "Polite",
                  "Confident",
                  "Short",
                ].map((item) => (

                  <button
                    key={item}
                    onClick={() => setTone(item)}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      tone === item
                        ? "bg-[#FF6B4A] text-white shadow-sm"
                        : "border border-[#E8E1D5] bg-white text-[#666158] hover:border-[#FF6B4A]"
                    }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            {/* GENERATE BUTTON */}
            <button
              onClick={generateReply}
              disabled={isLoading || !message.trim()}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B4A] px-5 py-4 font-semibold text-white shadow-lg shadow-[#FF6B4A]/20 transition hover:-translate-y-0.5 hover:bg-[#E85B3C] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >

              {isLoading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Working...
                </>
              ) : (
                <>
                  ✦ Generate Reply
                </>
              )}

            </button>

          </div>

          {/* OUTPUT CARD */}
          <div className="rounded-3xl border border-[#EAE3D8] bg-white p-6 shadow-[0_12px_40px_rgba(80,60,40,0.06)]">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="font-semibold">
                  Replixa&apos;s suggestion
                </h3>

                <p className="mt-1 text-sm text-[#918A80]">
                  Your AI-generated response will appear here.
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF3EE]">
                ✨
              </div>

            </div>

            {/* RESPONSE */}
            <div className="min-h-64 rounded-2xl border border-[#E8E1D5] bg-[#FFFDFB] p-5">

              {isLoading ? (

                <div className="flex h-52 flex-col items-center justify-center text-center">

                  <div className="mb-4 flex gap-1">

                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF6B4A]" />

                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF6B4A] [animation-delay:150ms]" />

                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF6B4A] [animation-delay:300ms]" />

                  </div>

                  <p className="font-medium text-[#555049]">
                    Replixa is writing...
                  </p>

                  <p className="mt-2 text-sm text-[#9A948B]">
                    Crafting your {tone.toLowerCase()} response.
                  </p>

                </div>

              ) : reply ? (

                <p className="whitespace-pre-wrap text-sm leading-7 text-[#3E3A35]">
                  {reply}
                </p>

              ) : (

                <div className="flex h-52 flex-col items-center justify-center text-center">

                  <div className="mb-4 text-4xl">
                    ✍️
                  </div>

                  <p className="font-medium text-[#555049]">
                    Your perfect reply starts here
                  </p>

                  <p className="mt-2 max-w-xs text-sm text-[#9A948B]">
                    Add a message and choose a tone to generate your response.
                  </p>

                </div>

              )}

            </div>

            {/* ACTION BUTTONS */}
            {reply && !isLoading && (

              <div className="mt-5 grid grid-cols-3 gap-2">

                <button
                  onClick={copyReply}
                  className="rounded-xl border border-[#E8E1D5] px-3 py-3 text-sm font-medium transition hover:bg-[#FFF8EF]"
                >
                  {copied ? "✓ Copied" : "Copy"}
                </button>

                <button
                  onClick={improveReply}
                  className="rounded-xl border border-[#E8E1D5] bg-[#FFF8EF] px-3 py-3 text-sm font-medium transition hover:border-[#FF6B4A]"
                >
                  ✨ Improve
                </button>

                <button
                  onClick={saveTemplate}
                  disabled={saved}
                  className="rounded-xl bg-[#5C8D76] px-3 py-3 text-sm font-medium text-white transition hover:bg-[#4E7D68] disabled:cursor-default disabled:opacity-80"
                >
                  {saved ? "✓ Saved" : "Save"}
                </button>

              </div>

            )}

          </div>

        </div>

        {/* QUICK TEMPLATES */}
        <div className="mt-8 rounded-3xl border border-[#EAE3D8] bg-[#FFF8EF] p-6">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold">
                Quick templates
              </h3>

              <p className="mt-1 text-sm text-[#918A80]">
                Start with a reply you use often.
              </p>
            </div>

            <span className="rounded-full bg-[#FFC857] px-3 py-1 text-xs font-semibold text-[#5A4310]">
              {templates.length} saved
            </span>

          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">

            {[
              "Follow-up message",
              "Meeting confirmation",
              "Thank you reply",
            ].map((template) => (

              <button
                key={template}
                onClick={() => useQuickTemplate(template)}
                className="rounded-2xl border border-[#E8E1D5] bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-[#FF6B4A]"
              >

                <p className="text-sm font-medium">
                  {template}
                </p>

                <p className="mt-1 text-xs text-[#9A948B]">
                  Use template →
                </p>

              </button>

            ))}

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#EEE8DD] py-8 text-center text-sm text-[#9A948B]">
        © 2026 Replixa AI · Smarter replies, less effort.
      </footer>

      {/* SAVED TEMPLATES MODAL */}
      {showTemplates && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-5 backdrop-blur-sm">

          <div className="w-full max-w-2xl rounded-3xl border border-[#EAE3D8] bg-[#FFFDF8] p-6 shadow-2xl">

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold">
                  Saved Templates
                </h2>

                <p className="mt-1 text-sm text-[#918A80]">
                  Your reusable AI-generated replies.
                </p>
              </div>

              <div className="flex items-center gap-2">

                {templates.length > 0 && (

                  <button
                    onClick={clearTemplates}
                    className="rounded-full px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50"
                  >
                    Clear all
                  </button>

                )}

                <button
                  onClick={() => setShowTemplates(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E1D5] bg-white text-lg hover:bg-[#FFF0EB]"
                >
                  ×
                </button>

              </div>

            </div>

            {/* EMPTY STATE */}
            {templates.length === 0 ? (

              <div className="rounded-2xl border border-dashed border-[#DCD4C7] bg-white p-10 text-center">

                <div className="mb-3 text-4xl">
                  📚
                </div>

                <p className="font-medium">
                  No saved templates yet
                </p>

                <p className="mt-2 text-sm text-[#918A80]">
                  Generate a reply and save it to see it here.
                </p>

              </div>

            ) : (

              /* TEMPLATE LIST */
              <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1">

                {templates.map((template) => (

                  <div
                    key={template.id}
                    className="rounded-2xl border border-[#E8E1D5] bg-white p-4"
                  >

                    <div>

                      <div className="flex flex-wrap items-center gap-2">

                        <h3 className="font-semibold">
                          {template.title}
                        </h3>

                        <span className="rounded-full bg-[#FFF0EB] px-2 py-1 text-[10px] font-medium text-[#D94F32]">
                          {template.tone}
                        </span>

                      </div>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#6F6960]">
                        {template.content}
                      </p>

                    </div>

                    <div className="mt-4 flex gap-2">

                      <button
                        onClick={() => useTemplate(template)}
                        className="rounded-xl bg-[#FF6B4A] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#E85B3C]"
                      >
                        Use Template
                      </button>

                      <button
                        onClick={() => deleteTemplate(template.id)}
                        className="rounded-xl border border-[#E8E1D5] px-4 py-2 text-sm font-medium text-[#777168] transition hover:border-red-300 hover:text-red-500"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      )}

    </main>
  );
}