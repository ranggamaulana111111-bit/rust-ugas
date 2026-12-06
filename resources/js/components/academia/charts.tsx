import { formatGpa, shortSemester } from './format';
import type { Semester } from './types';

function ChartEmpty() {
    return (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            Data belum tersedia untuk semester yang dipilih.
        </p>
    );
}

function DataTable({ semesters }: { semesters: Semester[] }) {
    return (
        <details className="mt-4 text-sm text-slate-600">
            <summary className="cursor-pointer rounded-md font-medium text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                Lihat data dalam tabel
            </summary>
            <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left">
                    <thead>
                        <tr className="text-xs uppercase tracking-wide text-slate-500">
                            <th className="border-b border-slate-200 py-2 pr-4 font-medium">Semester</th>
                            <th className="border-b border-slate-200 py-2 pr-4 font-medium">IP</th>
                            <th className="border-b border-slate-200 py-2 pr-4 font-medium">IPK kumulatif</th>
                            <th className="border-b border-slate-200 py-2 pr-4 font-medium">SKS ditempuh</th>
                            <th className="border-b border-slate-200 py-2 font-medium">SKS lulus</th>
                        </tr>
                    </thead>
                    <tbody>
                        {semesters.map((semester) => (
                            <tr key={semester.code}>
                                <td className="border-b border-slate-100 py-2 pr-4">{semester.label}</td>
                                <td className="border-b border-slate-100 py-2 pr-4">{formatGpa(semester.gpa)}</td>
                                <td className="border-b border-slate-100 py-2 pr-4">
                                    {formatGpa(semester.cumulativeGpa)}
                                </td>
                                <td className="border-b border-slate-100 py-2 pr-4">{semester.creditsTaken}</td>
                                <td className="border-b border-slate-100 py-2">{semester.creditsPassed}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </details>
    );
}

export function GpaTrendChart({
    semesters,
    selectedIndex,
}: {
    semesters: Semester[];
    selectedIndex: number;
}) {
    if (semesters.length === 0) {
        return <ChartEmpty />;
    }

    const width = 640;
    const height = 280;
    const left = 48;
    const right = 20;
    const top = 24;
    const bottom = 44;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;

    const x = (index: number) =>
        semesters.length === 1 ? left + plotWidth / 2 : left + (plotWidth * index) / (semesters.length - 1);
    const y = (value: number) => top + plotHeight * (1 - value / 4);

    const points = semesters.map((semester, index) => `${x(index)},${y(semester.gpa)}`).join(' ');
    const best = semesters.reduce((current, semester) => (semester.gpa > current.gpa ? semester : current));
    const worst = semesters.reduce((current, semester) => (semester.gpa < current.gpa ? semester : current));

    return (
        <figure>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full"
                role="img"
                aria-label={`Grafik tren indeks prestasi dari ${semesters[0].label} sampai ${semesters[semesters.length - 1].label}. Nilai IP tertinggi ${formatGpa(best.gpa)} pada ${best.label}.`}
            >
                {[0, 1, 2, 3, 4].map((tick) => (
                    <g key={tick}>
                        <line
                            x1={left}
                            y1={y(tick)}
                            x2={width - right}
                            y2={y(tick)}
                            stroke={tick === 0 ? '#CBD5E1' : '#E2E8F0'}
                            strokeWidth="1"
                        />
                        <text x={left - 10} y={y(tick) + 4} textAnchor="end" fontSize="12" fill="#64748B">
                            {tick.toFixed(2).replace('.', ',')}
                        </text>
                    </g>
                ))}

                <line x1={left} y1={top} x2={left} y2={top + plotHeight} stroke="#CBD5E1" strokeWidth="1" />

                <polyline
                    points={points}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />

                {semesters.map((semester, index) => (
                    <g key={semester.code}>
                        {index === selectedIndex && (
                            <circle cx={x(index)} cy={y(semester.gpa)} r={12} fill="#DBEAFE" />
                        )}
                        <circle
                            cx={x(index)}
                            cy={y(semester.gpa)}
                            r={index === selectedIndex ? 6 : 4.5}
                            fill={index === selectedIndex ? '#1D4ED8' : '#2563EB'}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                        >
                            <title>{`${semester.label}: IP ${formatGpa(semester.gpa)}`}</title>
                        </circle>
                        <text
                            x={x(index)}
                            y={height - 16}
                            textAnchor="middle"
                            fontSize="12"
                            fill={index === selectedIndex ? '#0F172A' : '#64748B'}
                            fontWeight={index === selectedIndex ? 600 : 400}
                        >
                            {shortSemester(semester.label)}
                        </text>
                    </g>
                ))}
            </svg>

            <figcaption className="mt-3 text-sm text-slate-600">
                IP tertinggi {formatGpa(best.gpa)} pada {best.label}, terendah {formatGpa(worst.gpa)} pada {worst.label}.
                Angka pada grafik adalah IP per semester, bukan IPK.
            </figcaption>

            <DataTable semesters={semesters} />
        </figure>
    );
}

export function CreditComparisonChart({
    semesters,
    selectedIndex,
}: {
    semesters: Semester[];
    selectedIndex: number;
}) {
    if (semesters.length === 0) {
        return <ChartEmpty />;
    }

    const width = 640;
    const height = 280;
    const left = 48;
    const right = 20;
    const top = 24;
    const bottom = 44;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;

    const maxCredits = Math.max(...semesters.map((semester) => semester.creditsTaken), 1);
    const axisMax = Math.max(4, Math.ceil(maxCredits / 4) * 4);
    const ticks: number[] = [];
    for (let value = 0; value <= axisMax; value += 4) {
        ticks.push(value);
    }

    const groupWidth = plotWidth / semesters.length;
    const barWidth = Math.min(20, Math.max(8, groupWidth * 0.22));
    const y = (value: number) => top + plotHeight * (1 - value / axisMax);
    const center = (index: number) => left + groupWidth * (index + 0.5);

    const totalTaken = semesters.reduce((total, semester) => total + semester.creditsTaken, 0);
    const totalPassed = semesters.reduce((total, semester) => total + semester.creditsPassed, 0);

    return (
        <figure>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full"
                role="img"
                aria-label={`Diagram batang perbandingan SKS ditempuh dan SKS lulus per semester. Rincian tersedia pada tabel di bawah grafik.`}
            >
                {ticks.map((tick) => (
                    <g key={tick}>
                        <line
                            x1={left}
                            y1={y(tick)}
                            x2={width - right}
                            y2={y(tick)}
                            stroke={tick === 0 ? '#CBD5E1' : '#E2E8F0'}
                            strokeWidth="1"
                        />
                        <text x={left - 10} y={y(tick) + 4} textAnchor="end" fontSize="12" fill="#64748B">
                            {tick}
                        </text>
                    </g>
                ))}

                <line x1={left} y1={top} x2={left} y2={top + plotHeight} stroke="#CBD5E1" strokeWidth="1" />

                {semesters.map((semester, index) => {
                    const takenHeight = plotHeight * (semester.creditsTaken / axisMax);
                    const passedHeight = plotHeight * (semester.creditsPassed / axisMax);

                    return (
                        <g key={semester.code}>
                            {index === selectedIndex && (
                                <rect
                                    x={left + groupWidth * index}
                                    y={top}
                                    width={groupWidth}
                                    height={plotHeight}
                                    fill="#EFF6FF"
                                />
                            )}

                            <rect
                                x={center(index) - barWidth - 1}
                                y={top + plotHeight - takenHeight}
                                width={barWidth}
                                height={takenHeight}
                                rx="3"
                                fill="#2563EB"
                            >
                                <title>{`${semester.label}: ${semester.creditsTaken} SKS ditempuh`}</title>
                            </rect>

                            <rect
                                x={center(index) + 1}
                                y={top + plotHeight - passedHeight}
                                width={barWidth}
                                height={passedHeight}
                                rx="3"
                                fill="#16A34A"
                            >
                                <title>{`${semester.label}: ${semester.creditsPassed} SKS lulus`}</title>
                            </rect>

                            <text
                                x={center(index)}
                                y={height - 16}
                                textAnchor="middle"
                                fontSize="12"
                                fill={index === selectedIndex ? '#0F172A' : '#64748B'}
                                fontWeight={index === selectedIndex ? 600 : 400}
                            >
                                {shortSemester(semester.label)}
                            </text>
                        </g>
                    );
                })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                    <span className="size-3 rounded-sm bg-blue-600" aria-hidden /> SKS ditempuh
                </span>
                <span className="flex items-center gap-2">
                    <span className="size-3 rounded-sm bg-green-600" aria-hidden /> SKS lulus
                </span>
            </div>

            <figcaption className="mt-2 text-sm text-slate-600">
                Total {totalTaken} SKS ditempuh dan {totalPassed} SKS lulus pada rentang yang ditampilkan. SKS lulus
                hanya menghitung mata kuliah yang memenuhi batas kelulusan.
            </figcaption>

            <DataTable semesters={semesters} />
        </figure>
    );
}
