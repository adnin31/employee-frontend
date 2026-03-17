import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { apiClient } from '../../api/client';
import { format } from 'date-fns';

export const Attendance = () => {
    const [lastAction, setLastAction] = useState<string | null>(null);
    const [currentTime] = useState(new Date());

    const checkInMutation = useMutation({
        mutationFn: () => apiClient.post('/attendance/check-in'),
        onSuccess: () => setLastAction('Checked In Successfully'),
        onError: (e: any) => setLastAction(e.response?.data?.message || 'Error checking in')
    });

    const checkOutMutation = useMutation({
        mutationFn: () => apiClient.post('/attendance/check-out'),
        onSuccess: () => setLastAction('Checked Out Successfully'),
        onError: (e: any) => setLastAction(e.response?.data?.message || 'Error checking out')
    });

    return (
        <div className="p-4 md:p-8 max-w-md mx-auto flex flex-col items-center justify-center min-h-[70vh]">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-800">{format(currentTime, 'EEEE, MMM do')}</h2>
                <p className="text-xl text-gray-500 mt-2">{format(currentTime, 'h:mm a')}</p>
            </div>

            {lastAction && (
                <div className="mb-8 p-4 bg-blue-50 text-blue-800 rounded-lg w-full text-center font-medium border border-blue-200">
                    {lastAction}
                </div>
            )}

            <div className="grid grid-cols-2 gap-4 w-full">
                <button
                    onClick={() => checkInMutation.mutate()}
                    disabled={checkInMutation.isPending || checkOutMutation.isPending}
                    className="bg-green-500 hover:bg-green-600 text-white rounded-2xl py-12 text-xl font-bold shadow-lg disabled:opacity-50 transition-transform active:scale-95"
                >
                    {checkInMutation.isPending ? 'Processing...' : 'Check In'}
                </button>

                <button
                    onClick={() => checkOutMutation.mutate()}
                    disabled={checkInMutation.isPending || checkOutMutation.isPending}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-2xl py-12 text-xl font-bold shadow-lg disabled:opacity-50 transition-transform active:scale-95"
                >
                    {checkOutMutation.isPending ? 'Processing...' : 'Check Out'}
                </button>
            </div>
        </div>
    );
};
