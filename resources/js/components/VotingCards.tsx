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
                    variant={currentVote === value ? 'default' : 'outline'}
                    className={`
                        w-16 h-24 text-2xl font-bold rounded-xl shadow-md transition-all transform hover:-translate-y-1
                        ${currentVote === value
                            ? 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400 ring-offset-2'
                            : 'bg-white text-gray-800 hover:bg-gray-50 border-gray-200'}
                    `}
                >
                    {value}
                </Button>
            ))}
        </div>
    );
}
