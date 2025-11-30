import { Message } from '@/types';
import { useForm } from '@inertiajs/react';
import { FormEventHandler, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Props {
    messages: Message[];
    roomId: string;
}

export default function Chat({ messages, roomId }: Props) {
    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('chat.store', roomId), {
            onSuccess: () => reset(),
            preserveScroll: true,
        });
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 font-semibold text-gray-700 dark:text-gray-200">
                Team Chat
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-96">
                {messages.map((msg) => (
                    <div key={msg.id} className="flex flex-col">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            {msg.participant?.name || 'Unknown'}
                        </span>
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 text-sm text-gray-800 dark:text-gray-200 inline-block self-start mt-1">
                            {msg.content}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={submit} className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex gap-2">
                <Input
                    type="text"
                    value={data.content}
                    onChange={(e) => setData('content', e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                    disabled={processing}
                />
                <Button type="submit" disabled={processing || !data.content.trim()}>
                    Send
                </Button>
            </form>
        </div>
    );
}
