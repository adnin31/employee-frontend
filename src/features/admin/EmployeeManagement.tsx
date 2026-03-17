import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search, UserPlus, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { apiClient } from '../../api/client';
import type { EmployeeDto, CreateEmployeeDto, UpdateEmployeeDto, PaginatedResponse } from '../../api/dtos';
import { EmployeeFormModal } from './EmployeeFormModal';

export const EmployeeManagement = () => {
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<EmployeeDto | null>(null);
    const [mutationError, setMutationError] = useState<string | null>(null);

    const limit = 10;

    const { data, isLoading } = useQuery({
        queryKey: ['employees', page, search],
        queryFn: async () => {
            const { data } = await apiClient.get<PaginatedResponse<EmployeeDto>>('/users/admin/manage', {
                params: { page, limit, search: search || undefined },
            });
            return data;
        },
    });

    const createMutation = useMutation({
        mutationFn: (data: CreateEmployeeDto) => apiClient.post('/users/admin/manage', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
            closeModal();
        },
        onError: (err: any) => {
            setMutationError(err?.response?.data?.message ?? 'Failed to create employee');
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateEmployeeDto }) =>
            apiClient.patch(`/users/admin/manage/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
            closeModal();
        },
        onError: (err: any) => {
            setMutationError(err?.response?.data?.message ?? 'Failed to update employee');
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => apiClient.delete(`/users/admin/manage/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
        },
    });

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingEmployee(null);
        setMutationError(null);
    };

    const openAdd = () => {
        setEditingEmployee(null);
        setMutationError(null);
        setIsModalOpen(true);
    };

    const openEdit = (emp: EmployeeDto) => {
        setEditingEmployee(emp);
        setMutationError(null);
        setIsModalOpen(true);
    };

    const handleFormSubmit = (formData: CreateEmployeeDto | UpdateEmployeeDto) => {
        if (editingEmployee) {
            updateMutation.mutate({ id: editingEmployee.id, data: formData as UpdateEmployeeDto });
        } else {
            createMutation.mutate(formData as CreateEmployeeDto);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        setSearch(searchInput);
    };

    const handleDelete = (emp: EmployeeDto) => {
        if (window.confirm(`Are you sure you want to delete "${emp.name}"? This action cannot be undone.`)) {
            deleteMutation.mutate(emp.id);
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Employee Management</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {data ? `${data.total} employee${data.total !== 1 ? 's' : ''} total` : ''}
                    </p>
                </div>
                <button
                    onClick={openAdd}
                    className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <UserPlus className="w-4 h-4" />
                    Add Employee
                </button>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-3 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search by name, email or position..."
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                </div>
                <button type="submit" className="px-4 py-2.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
                    Search
                </button>
            </form>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Position</th>
                                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                                <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i}>
                                        {Array.from({ length: 5 }).map((_, j) => (
                                            <td key={j} className="px-5 py-4">
                                                <div className="h-4 bg-gray-100 rounded animate-pulse" />
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : data?.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-5 py-12 text-center text-gray-400 text-sm">
                                        No employees found. {search && <button onClick={() => { setSearch(''); setSearchInput(''); }} className="text-blue-600 hover:underline">Clear search</button>}
                                    </td>
                                </tr>
                            ) : (
                                data?.data.map((emp) => (
                                    <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold text-sm flex-shrink-0">
                                                    {emp.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="font-medium text-gray-900 text-sm">{emp.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">{emp.email}</td>
                                        <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">{emp.position}</td>
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${emp.role === 'HRD' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                                                {emp.role}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEdit(emp)}
                                                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(emp)}
                                                    disabled={deleteMutation.isPending}
                                                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {data && data.totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
                        <span className="text-sm text-gray-500">
                            Page {data.page} of {data.totalPages}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg disabled:opacity-40 transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                                disabled={page === data.totalPages}
                                className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg disabled:opacity-40 transition-colors"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Form Modal */}
            {isModalOpen && (
                <EmployeeFormModal
                    employee={editingEmployee}
                    onClose={closeModal}
                    onSubmit={handleFormSubmit}
                    isLoading={createMutation.isPending || updateMutation.isPending}
                    error={mutationError}
                />
            )}
        </div>
    );
};
