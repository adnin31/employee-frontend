import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { Bell } from 'lucide-react';

export const AdminAlertListener = () => {
    const [alerts, setAlerts] = useState<string[]>([]);

    useEffect(() => {
        // In a real app backend, we would emit via WebSockets
        const socket = io('http://localhost:7000', {
            transports: ['websocket'],
            autoConnect: true,
        });

        socket.on('admin_alert', (data) => {
            setAlerts(prev => [data.message, ...prev.slice(0, 4)]);
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    if (alerts.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            {alerts.map((alert, idx) => (
                <div key={idx} className="bg-white border-l-4 border-blue-500 text-gray-800 shadow-lg rounded p-4 flex items-start max-w-sm animate-fade-in-up">
                    <Bell className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                    <p className="text-sm">{alert}</p>
                </div>
            ))}
        </div>
    );
};
