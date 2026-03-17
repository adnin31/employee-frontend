import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import type { EmployeeDto, CreateEmployeeDto, UpdateEmployeeDto } from '../../api/dtos';

const schema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    position: z.string().min(2, 'Position is required'),
    phone_number: z.string().min(5, 'Phone number is required'),
    password: z.string().optional(),
    role: z.enum(['EMPLOYEE', 'HRD']).optional(),
});

type FormData = z.infer<typeof schema>;

interface EmployeeFormModalProps {
    employee?: EmployeeDto | null;
    onClose: () => void;
    onSubmit: (data: CreateEmployeeDto | UpdateEmployeeDto) => void;
    isLoading?: boolean;
    error?: string | null;
}

export const EmployeeFormModal = ({ employee, onClose, onSubmit, isLoading, error }: EmployeeFormModalProps) => {
    const isEditing = !!employee;

    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(
            isEditing
                ? schema
                : schema.extend({
                    email: z.string().email('Invalid email address'),
                    password: z.string().min(6, 'Password must be at least 6 characters'),
                    role: z.enum(['EMPLOYEE', 'HRD']),
                })
        ),
        defaultValues: { role: 'EMPLOYEE' },
    });

    useEffect(() => {
        if (employee) {
            reset({ name: employee.name, position: employee.position, phone_number: employee.phone_number });
        } else {
            reset({ name: '', email: '', position: '', phone_number: '', password: '', role: 'EMPLOYEE' });
        }
    }, [employee, reset]);

    const onFormSubmit = (data: FormData) => {
        if (isEditing) {
            onSubmit({ name: data.name, position: data.position, phone_number: data.phone_number } as UpdateEmployeeDto);
        } else {
            onSubmit({
                name: data.name,
                email: data.email!,
                position: data.position,
                phone_number: data.phone_number,
                password: data.password!,
                role: data.role!,
            } as CreateEmployeeDto);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">
                        {isEditing ? 'Edit Employee' : 'Add New Employee'}
                    </h2>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                            {...register('name')}
                            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="e.g. John Doe"
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
                    </div>

                    {!isEditing && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                            <input
                                {...register('email')}
                                type="email"
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                placeholder="e.g. john@company.com"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                        <input
                            {...register('position')}
                            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="e.g. Software Engineer"
                        />
                        {errors.position && <p className="mt-1 text-xs text-red-600">{errors.position.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                        <input
                            {...register('phone_number')}
                            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="e.g. 081234567890"
                        />
                        {errors.phone_number && <p className="mt-1 text-xs text-red-600">{errors.phone_number.message}</p>}
                    </div>

                    {!isEditing && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Initial Password *</label>
                                <input
                                    {...register('password')}
                                    type="password"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                    placeholder="Min. 6 characters"
                                />
                                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
                            </div>

                            {/* Role — styled radio toggle buttons, no native popup */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                                <div className="flex gap-2">
                                    <label className="flex-1 cursor-pointer">
                                        <input
                                            {...register('role')}
                                            type="radio"
                                            value="EMPLOYEE"
                                            className="sr-only peer"
                                        />
                                        <span className="block text-center px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 hover:bg-gray-50 transition-colors">
                                            Employee
                                        </span>
                                    </label>
                                    <label className="flex-1 cursor-pointer">
                                        <input
                                            {...register('role')}
                                            type="radio"
                                            value="HRD"
                                            className="sr-only peer"
                                        />
                                        <span className="block text-center px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 hover:bg-gray-50 transition-colors">
                                            HRD
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-300 text-white  rounded-xl font-medium hover:bg-red-700 bg-red-600 transition-colors">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 disabled:opacity-60 transition-colors"
                        >
                            {isLoading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Add Employee')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
