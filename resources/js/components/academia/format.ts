export function formatGpa(value: number): string {
    return value.toFixed(2).replace('.', ',');
}

export function formatPercent(value: number): string {
    return `${Math.round(value)}%`;
}

export function shortSemester(label: string): string {
    return label.replace('Semester', 'Sem');
}

export function relativeDay(days: number): string {
    if (days === 0) return 'Hari ini';
    if (days === 1) return 'Besok';
    return `${days} hari lagi`;
}
