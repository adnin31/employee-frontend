import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import type { AttendanceDto } from '../../api/dtos';
import { format, subDays } from 'date-fns';

export const AttendanceSummary = () => {
    const [dateRange, setDateRange] = useState({
        from: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
        to: format(new Date(), 'yyyy-MM-dd'),
    });

    const { data: attendances, isLoading } = useQuery({
        queryKey: ['attendance', dateRange],
        queryFn: async () => {
            const { data } = await apiClient.get<AttendanceDto[]>('/attendance/summary', {
                params: dateRange,
            });
            return data;
        },
    });

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Attendance Summary</h2>

            {/* Filter Section */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                    <input
                        type="date"
                        value={dateRange.from}
                        onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                        className="border-gray-300 rounded-md shadow-sm border p-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                    <input
                        type="date"
                        value={dateRange.to}
                        onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                        className="border-gray-300 rounded-md shadow-sm border p-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-lg shadow border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date</th>
                                <th className="px-4 py-3 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Check In</th>
                                <th className="px-4 py-3 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Check Out</th>
                                <th className="px-4 py-3 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {isLoading ? (
                                <tr><td colSpan={4} className="px-6 py-4 text-center text-gray-500">Loading...</td></tr>
                            ) : attendances?.length === 0 ? (
                                <tr><td colSpan={4} className="px-6 py-4 text-center text-gray-500">No attendance records found for this period.</td></tr>
                            ) : (
                                attendances?.map((record) => (
                                    <tr key={record.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-900 font-medium">
                                            {format(new Date(record.created_at), 'MMM dd, yyyy')}
                                        </td>
                                        <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-500">
                                            {record.check_in ? format(new Date(record.check_in), 'h:mm a') : '-'}
                                        </td>
                                        <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-500">
                                            {record.check_out ? format(new Date(record.check_out), 'h:mm a') : '-'}
                                        </td>
                                        <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                                          ${record.status === 'PRESENT' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
