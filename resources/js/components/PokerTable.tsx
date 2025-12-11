import { Participant, Vote } from '@/types';
import { useEffect, useState, useRef } from 'react';

interface Props {
    participants: Participant[];
    votes: Vote[];
    isRevealed: boolean;
}

export default function PokerTable({ participants, votes, isRevealed }: Props) {
    const [countdown, setCountdown] = useState<number | null>(null);
    const [showResults, setShowResults] = useState(false);

    // We use a specific effect to handle the reveal transition
    useEffect(() => {
        if (isRevealed) {
            // Start countdown
            setCountdown(3);
            setShowResults(false);

            const timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev === null || prev <= 1) {
                        clearInterval(timer);
                        setShowResults(true);
                        return null;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        } else {
            // Reset if cards are hidden
            setCountdown(null);
            setShowResults(false);
        }
    }, [isRevealed]);

    const getVote = (participantId: number) => {
        return votes.find((v) => v.participant_id === participantId);
    };

    return (
        <div className="relative flex items-center justify-center w-full h-96 bg-slate-200 rounded-3xl border-4 border-slate-300 shadow-xl overflow-hidden">
            {/* Countdown Overlay */}
            {countdown !== null && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <span className="text-9xl font-black text-white drop-shadow-lg scale-150 animate-bounce">
                        {countdown}
                    </span>
                </div>
            )}

            {/* Table Surface */}
            <div className="grid grid-cols-3 gap-4 p-8 z-10">
                {participants.map((participant) => {
                    const vote = getVote(participant.id);
                    return (
                        <div key={participant.id} className="flex flex-col items-center">
                            <div className={`
                                w-16 h-24 rounded-lg flex items-center justify-center text-2xl font-bold shadow-md transition-all
                                ${vote
                                    ? (showResults
                                        ? 'bg-white text-gray-900 border-2 border-gray-200'
                                        : 'bg-indigo-600 border-2 border-indigo-700')
                                    : 'border-2 border-dashed border-slate-400 bg-slate-100'}
                            `}>
                                {vote ? (showResults ? vote.value : '') : ''}
                            </div>
                            <span className="mt-2 text-gray-700 text-sm font-medium bg-white/50 px-2 py-1 rounded">
                                {participant.name}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
