import { Form } from '@inertiajs/react';

interface Task {
    id: number;
    title: string;
    completed: boolean;
}

interface Props {
    tasks: Task[];
}

export default function Index({ tasks }: Props) {
    const remaining = tasks.filter((task) => !task.completed).length;

    return (
        <main className="min-h-screen bg-zinc-50 px-4 py-16 text-zinc-900">
            <div className="mx-auto w-full max-w-xl">
                <header className="mb-8">
                    <h1 className="font-serif text-4xl">Tugas</h1>
                    <p className="mt-2 text-sm text-zinc-500">
                        {remaining} dari {tasks.length} tugas belum selesai.
                    </p>
                </header>

                <Form action="/tasks" method="post" resetOnSuccess className="mb-8">
                    {({ errors, processing }) => (
                        <div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Tambahkan tugas baru..."
                                    autoComplete="off"
                                    className="min-w-0 flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20"
                                />
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    Tambah
                                </button>
                            </div>
                            {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
                        </div>
                    )}
                </Form>

                {tasks.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
                        Belum ada tugas. Tambahkan tugas pertama Anda di atas.
                    </p>
                ) : (
                    <ul className="space-y-2">
                        {tasks.map((task) => (
                            <li
                                key={task.id}
                                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm"
                            >
                                <Form action={`/tasks/${task.id}`} method="patch">
                                    {({ processing }) => (
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            aria-label={task.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
                                            className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition ${
                                                task.completed
                                                    ? 'border-emerald-500 bg-emerald-500 text-white'
                                                    : 'border-zinc-300 text-transparent hover:border-zinc-500'
                                            }`}
                                        >
                                            <svg viewBox="0 0 16 16" fill="none" className="size-3.5">
                                                <path
                                                    d="M3 8.5 6.5 12 13 4.5"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </button>
                                    )}
                                </Form>

                                <span
                                    className={`min-w-0 flex-1 truncate text-sm ${
                                        task.completed ? 'text-zinc-400 line-through' : 'text-zinc-800'
                                    }`}
                                >
                                    {task.title}
                                </span>

                                <Form action={`/tasks/${task.id}`} method="delete">
                                    {({ processing }) => (
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="text-xs font-medium text-zinc-400 transition hover:text-red-600"
                                        >
                                            Hapus
                                        </button>
                                    )}
                                </Form>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </main>
    );
}
