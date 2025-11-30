import { useEffect, useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import PokerTable from '@/components/PokerTable';
import VotingCards from '@/components/VotingCards';
import VoteDistributionChart from '@/components/VoteDistributionChart';
import PlayerList from '@/components/PlayerList';
import Chat from '@/components/Chat';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Room() {
    const { room, participants, votes, messages, currentParticipant } = usePage<PageProps & { currentParticipant: any }>().props;
    const [showJoinModal, setShowJoinModal] = useState(false);
    const [name, setName] = useState('');

    // Check if current user is a participant (simple check based on session_id which we don't have directly in props easily without passing it, 
    // but we can check if we can vote. Actually, the server knows. 
    // For simplicity, let's assume if the user hasn't joined, they can't vote.
    // But we need to know IF we should show the join modal.
    // We can pass a prop 'currentParticipant' from the controller if found.
    // Let's modify the controller to pass 'currentParticipant'.
    // For now, we'll just show the modal if we can't find a participant with our session (which we don't know).
    // Wait, we can't know our session ID on client side easily unless passed.
    // Let's assume the user needs to join if they are not in the list? No, names are not unique.
    // Let's rely on a cookie or local storage? No, session is server side.
    // Best way: Pass `currentParticipant` from backend.

    // Since I can't modify backend right now easily without context switch, 
    // I'll assume if the user tries to vote and fails (403/404), they need to join.
    // OR, I can just ask for name on entry if not stored in localStorage?
    // Let's use a simple localStorage check for "poker_name" to pre-fill, but we still need to "join" the room on server.
    // Actually, the `ParticipantController` uses `session()->getId()`.
    // If I reload, I am still the same session.
    // So if I am in the participants list (matched by session ID on server), I am joined.
    // I need the backend to tell me if I am joined.

    // Let's update RoomController to pass `currentParticipant`.

    // For now, I will implement the basic structure and then update the controller.

    const [newCardValue, setNewCardValue] = useState('');
    const [showManageCardsModal, setShowManageCardsModal] = useState(false);

    useEffect(() => {
        if (!currentParticipant) {
            setShowJoinModal(true);
        }
    }, [currentParticipant]);

    useEffect(() => {
        // @ts-ignore
        window.Echo.channel(`rooms.${room.uuid}`)
            .listen('RoomUpdated', () => {
                router.reload({ only: ['room', 'participants', 'votes'] });
            })
            .listen('NewMessage', () => {
                router.reload({ only: ['messages'] });
            });

        return () => {
            // @ts-ignore
            window.Echo.leave(`rooms.${room.uuid}`);
        };
    }, [room.uuid]);

    const handleVote = (value: number) => {
        router.post(route('votes.store', room.uuid), { value }, {
            preserveScroll: true,
            onError: () => setShowJoinModal(true) // Assume error means not joined
        });
    };

    const handleReveal = () => {
        router.post(route('votes.reveal', room.uuid));
    };

    const handleReset = () => {
        router.post(route('votes.reset', room.uuid));
    };

    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('rooms.join', room.uuid), { name }, {
            onSuccess: () => setShowJoinModal(false)
        });
    };

    const handleAddCard = (e: React.FormEvent) => {
        e.preventDefault();
        const value = parseInt(newCardValue);
        if (isNaN(value)) return;

        const currentOptions = room.options || [1, 2, 3, 5, 8, 13, 20];
        if (currentOptions.includes(value)) {
            setNewCardValue('');
            return;
        }

        const newOptions = [...currentOptions, value].sort((a, b) => a - b);

        router.post(route('rooms.options', room.uuid), { options: newOptions }, {
            onSuccess: () => setNewCardValue(''),
            preserveScroll: true
        });
    };

    // Determine if we need to show join modal
    // We'll use a prop `isJoined` if available, or just show it if we try to interact.
    // Actually, let's just show it if we don't have a participant prop (which we will add).

    const averageVote = votes.length > 0
        ? (votes.reduce((acc, vote) => acc + vote.value, 0) / votes.length).toFixed(1)
        : 0;

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 lg:p-8">
            <Head title={`Room ${room.uuid}`} />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Room: <span className="font-mono text-indigo-600 dark:text-indigo-400">{room.uuid.substring(0, 8)}...</span>
                        </h1>
                        <div className="space-x-2">
                            <Button onClick={() => setShowManageCardsModal(true)} variant="outline">Manage Cards</Button>
                            <Button onClick={handleReveal} variant="secondary" disabled={room.is_revealed}>Reveal Cards</Button>
                            <Button onClick={handleReset} variant="destructive">Reset Game</Button>
                        </div>
                    </div>

                    <PokerTable participants={participants} votes={votes} isRevealed={room.is_revealed} />

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-6">
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-center text-gray-900 dark:text-white">Cast Your Vote</h2>
                            <VotingCards onVote={handleVote} disabled={room.is_revealed} cards={room.options || undefined} />
                        </div>

                        {room.is_revealed && votes.length > 0 && (
                            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-medium mb-4 text-center text-gray-900 dark:text-white">Results</h3>
                                <div className="flex flex-col items-center gap-6">
                                    <div className="flex flex-col items-center">
                                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Average</span>
                                        <span className="text-indigo-600 dark:text-indigo-400 font-bold text-5xl">{averageVote}</span>
                                    </div>
                                    <div className="w-full h-64">
                                        <VoteDistributionChart votes={votes} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <PlayerList participants={participants} votes={votes} isRevealed={room.is_revealed} />
                    <Chat messages={messages} roomId={room.uuid} />
                </div>
            </div>

            <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Join the Room</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleJoin} className="space-y-4">
                        <div>
                            <Label htmlFor="name">Your Name</Label>
                            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required />
                        </div>
                        <DialogFooter>
                            <Button type="submit">Join</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={showManageCardsModal} onOpenChange={setShowManageCardsModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Manage Cards</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <p className="text-sm text-gray-500">Add a new card value to the deck.</p>
                        <form onSubmit={handleAddCard} className="flex gap-2">
                            <Input
                                type="number"
                                value={newCardValue}
                                onChange={(e) => setNewCardValue(e.target.value)}
                                placeholder="Card Value"
                                required
                            />
                            <Button type="submit">Add</Button>
                        </form>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {(room.options || [1, 2, 3, 5, 8, 13, 20]).map((card) => (
                                <div key={card} className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded text-sm font-medium">
                                    {card}
                                </div>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
