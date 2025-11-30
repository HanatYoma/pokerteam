import { Participant, Vote } from '@/types';

interface Props {
    participants: Participant[];
    votes: Vote[];
    isRevealed: boolean;
}

export default function PokerTable({ participants, votes, isRevealed }: Props) {
    const getVote = (participantId: number) => {
        return votes.find((v) => v.participant_id === participantId);
    };

    return (
        <div className="relative flex items-center justify-center w-full h-96 bg-green-800 rounded-full border-8 border-green-900 shadow-2xl">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-900/20 font-bold text-6xl select-none">
                POKER
            </div>

            {/* Players positioned around the table would be complex to calculate dynamically perfectly, 
                so for simplicity we will just render the cards in the center for now or use a grid layout in the parent.
                Actually, let's just render the "Table" visual here and maybe put cards on it?
                
                Better approach for a simple responsive design:
                Just render the table surface. The players are listed around it in the main layout.
                Or render the cards ON the table.
            */}

            <div className="grid grid-cols-3 gap-4 p-8">
                {participants.map((participant) => {
                    const vote = getVote(participant.id);
                    return (
                        <div key={participant.id} className="flex flex-col items-center">
                            <div className={`
                                w-16 h-24 rounded-lg border-2 flex items-center justify-center text-2xl font-bold shadow-md transition-all
                                ${vote
                                    ? (isRevealed
                                        ? 'bg-white text-black border-gray-300'
                                        : 'bg-blue-600 border-blue-800')
                                    : 'border-dashed border-green-600 bg-transparent'}
                            `}>
                                {vote ? (isRevealed ? vote.value : '🃏') : ''}
                            </div>
                            <span className="mt-2 text-white text-sm font-medium bg-black/30 px-2 py-1 rounded">
                                {participant.name}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
