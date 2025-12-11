import { Button } from '@/components/ui/button';

interface Props {
    onVote: (value: number) => void;
    currentVote?: number;
    disabled?: boolean;
    cards?: number[];
}

const DEFAULT_CARDS = [1, 2, 3, 5, 8, 13, 20];

export default function VotingCards({ onVote, currentVote, disabled, cards = DEFAULT_CARDS }: Props) {
    return (
        <div className="flex flex-wrap justify-center gap-4 p-4">
            {cards.map((value) => (
                <Button
                    key={value}
                    onClick={() => onVote(value)}
                    disabled={disabled}
                    variant={currentVote === value ? 'default' : 'secondary'}
                    className={`
                        w-16 h-24 text-2xl font-bold rounded-xl shadow-sm transition-all transform hover:-translate-y-1
                        ${currentVote === value
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 ring-4 ring-indigo-200'
                            : 'bg-white text-gray-900 border-2 border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}
                    `}
                >
                    {value}
                </Button>
            ))}
        </div>
    );
}
