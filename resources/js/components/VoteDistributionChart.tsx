import { Vote } from '@/types';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface Props {
    votes: Vote[];
}

export default function VoteDistributionChart({ votes }: Props) {
    const data = votes.reduce((acc, vote) => {
        const existing = acc.find((item) => item.value === vote.value);
        if (existing) {
            existing.count++;
        } else {
            acc.push({ value: vote.value, count: 1 });
        }
        return acc;
    }, [] as { value: number; count: number }[]).sort((a, b) => a.value - b.value);

    return (
        <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis dataKey="value" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '0.5rem', color: '#fff' }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill="#4f46e5" />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
