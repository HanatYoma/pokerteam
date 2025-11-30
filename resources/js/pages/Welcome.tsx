import { Head, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    const createRoom = () => {
        router.post(route('rooms.store'));
    };

    return (
        <>
            <Head title="Planning Poker" />
            <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 selection:bg-red-500 selection:text-white">
                <div className="w-full max-w-2xl px-6 lg:max-w-7xl">
                    <header className="grid grid-cols-2 items-center gap-2 py-10 lg:grid-cols-3">
                        <div className="flex lg:justify-center lg:col-start-2">
                             <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Planning Poker</h1>
                        </div>
                    </header>

                    <main className="mt-6 flex flex-col items-center justify-center">
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg text-center">
                            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                                Create a room and invite your team to start estimating story points.
                            </p>
                            
                            <Button 
                                onClick={createRoom}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors"
                            >
                                Create New Room
                            </Button>
                        </div>
                    </main>

                    <footer className="py-16 text-center text-sm text-black dark:text-white/70">
                        Built with Laravel & React
                    </footer>
                </div>
            </div>
        </>
    );
}
