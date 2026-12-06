import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

import type { AgentReply } from './types';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    text: string;
}

const QUICK_QUESTIONS = [
    'Berapa IPK saya?',
    'Berapa SKS yang sudah saya tempuh?',
    'Mata kuliah apa yang perlu diulang?',
    'Kapan ujian saya berikutnya?',
    'Bagaimana kehadiran saya?',
];

const GREETING =
    'Selamat datang. Saya dapat membantu membaca IPK, IP semester, SKS, kehadiran, mata kuliah yang perlu diulang, dan jadwal ujian dari data akademik simulasi.';

export function AgentPanel({
    open,
    onOpenChange,
    semesterCode,
    semesterLabel,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    semesterCode: string;
    semesterLabel: string;
}) {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'assistant', text: GREETING },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const nextId = useRef(2);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const list = listRef.current;
        if (list) {
            list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
        }
    }, [messages, loading, open]);

    const ask = async (raw: string) => {
        const question = raw.trim();
        if (!question || loading) return;

        setMessages((current) => [...current, { id: nextId.current++, role: 'user', text: question }]);
        setInput('');
        setError(null);
        setLoading(true);

        try {
            const params = new URLSearchParams({ q: question, semester: semesterCode });
            const response = await fetch(`/api/agent?${params.toString()}`, {
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`Agent request failed with ${response.status}`);
            }

            const data = (await response.json()) as AgentReply;
            setMessages((current) => [...current, { id: nextId.current++, role: 'assistant', text: data.answer }]);
        } catch {
            setError('Data belum dapat dimuat. Coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        void ask(input);
    };

    return (
        <>
            {!open && (
                <button
                    type="button"
                    onClick={() => onOpenChange(true)}
                    className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                    <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
                        <path
                            d="M4 5.5h16v10H9l-5 4v-14Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                        />
                        <path d="M8.5 9.5h7M8.5 12.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    Agent Akademik
                </button>
            )}

            {open && (
                <section
                    role="dialog"
                    aria-label="Agent Akademik"
                    className="fixed inset-x-3 bottom-3 z-50 flex max-h-[85vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px]"
                >
                    <header className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
                        <div>
                            <h2 className="font-semibold text-slate-900">Agent Akademik</h2>
                            <p className="text-xs text-slate-500">
                                Menjawab dari data simulasi · konteks {semesterLabel}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            aria-label="Tutup agent"
                            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                            <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden>
                                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        </button>
                    </header>

                    <div
                        ref={listRef}
                        aria-live="polite"
                        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
                    >
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                            >
                                <p
                                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                                        message.role === 'user'
                                            ? 'rounded-br-sm bg-blue-600 text-white'
                                            : 'rounded-bl-sm bg-slate-100 text-slate-800'
                                    }`}
                                >
                                    {message.text}
                                </p>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3">
                                    <span className="sr-only">Agent sedang menyiapkan jawaban</span>
                                    {[0, 1, 2].map((dot) => (
                                        <span
                                            key={dot}
                                            className="size-1.5 animate-bounce rounded-full bg-slate-400"
                                            style={{ animationDelay: `${dot * 120}ms` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {error && (
                            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="border-t border-slate-200 px-4 py-3">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                            {QUICK_QUESTIONS.map((question) => (
                                <button
                                    key={question}
                                    type="button"
                                    disabled={loading}
                                    onClick={() => void ask(question)}
                                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                >
                                    {question}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit} className="flex items-center gap-2">
                            <label htmlFor="agent-question" className="sr-only">
                                Pertanyaan untuk agent
                            </label>
                            <input
                                id="agent-question"
                                type="text"
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                placeholder="Tulis pertanyaan akademik..."
                                autoComplete="off"
                                className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            />
                            <button
                                type="submit"
                                disabled={loading || input.trim().length === 0}
                                className="rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                            >
                                Kirim
                            </button>
                        </form>
                    </div>
                </section>
            )}
        </>
    );
}
