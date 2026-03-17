import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import type { UpdateProfileDto } from '../../api/dtos';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const profileSchema = z.object({
    phone_number: z.string().min(8, 'Phone number is too short').optional(),
    password: z.string().min(6, 'Password min 6 params').optional().or(z.literal('')),
    photo_url: z.string().url('Invalid URL').optional().or(z.literal('')),
});

type ProfileForm = z.infer<typeof profileSchema>;

export const Profile = () => {
    const { user, refreshUser } = useAuth();
    const [success, setSuccess] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            phone_number: user?.phone_number || '',
            photo_url: user?.photo_url || '',
            password: '',
        }
    });

    const updateMutation = useMutation({
        mutationFn: (data: UpdateProfileDto) => apiClient.patch('/users/profile', data),
        onSuccess: () => {
            setSuccess(true);
            refreshUser();
            setTimeout(() => setSuccess(false), 3000);
        },
    });

    const onSubmit = (data: ProfileForm) => {
        const payload: UpdateProfileDto = {};
        if (data.phone_number) payload.phone_number = data.phone_number;
        if (data.password) payload.password = data.password;
        if (data.photo_url) payload.photo_url = data.photo_url;

        updateMutation.mutate(payload);
    };

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Update Profile</h2>

            {success && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">
                    Profile updated successfully!
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <input
                        {...register('phone_number')}
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 border p-3"
                    />
                    {errors.phone_number && <p className="mt-1 text-sm text-red-600">{errors.phone_number.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Photo URL</label>
                    <input
                        {...register('photo_url')}
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 border p-3"
                        placeholder="https://..."
                    />
                    {errors.photo_url && <p className="mt-1 text-sm text-red-600">{errors.photo_url.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">New Password (Leave blank to keep current)</label>
                    <input
                        {...register('password')}
                        type="password"
                        className="mt-1 block w-full rounded-md border-gray-300 border p-3"
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                </div>

                <button
                    type="submit"
                    disabled={updateMutation.isPending}
                    className="w-full bg-blue-600 text-white rounded-md py-3 font-semibold disabled:opacity-50"
                >
                    {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
        </div>
    );
};
