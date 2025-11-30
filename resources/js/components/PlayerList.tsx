import { Participant, Vote } from '@/types';

interface Props {
    participants: Participant[];
    votes: Vote[];
    isRevealed: boolean;
}

export default function PlayerList({ participants, votes, isRevealed }: Props) {
    const hasVoted = (participantId: number) => {
        return votes.some((v) => v.participant_id === participantId);
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Participants ({participants.length})</h3>
            <ul className="space-y-2">
                {participants.map((participant) => (
                    <li key={participant.id} className="flex items-center justify-between p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold">
                                {participant.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-gray-800 dark:text-gray-200 font-medium">{participant.name}</span>
                        </div>
                        <div>
                            {hasVoted(participant.id) ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                    Voted
                                </span>
                            ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                                    Thinking...
                                </span>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
