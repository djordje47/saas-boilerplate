import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { Head, Link, usePage } from "@inertiajs/react";
import { LockClosedIcon } from "@heroicons/react/24/outline/index.js";

export default function Feature({ feature, answer, children }) {
    const { auth } = usePage().props;
    const availableCredits = auth.user.available_credits;

    return (
        <AuthenticatedLayout header={
            <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                {feature.name}
            </h2>
        }>
            <Head title={feature.name} />
            <div className="container mx-auto">
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        {answer !== null && (
                            <div className="mb-3 py-3 px-5 rounded text-white bg-emerald-600 text-xl">
                                Result of calculation: {answer}
                            </div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg relative">
                        {availableCredits !== null && feature.required_credits > availableCredits && (
                            <div
                                className="absolute left-0 top-0 right-0 bottom-0 z-20 flex-col items-center justify-center bg-white/70 gap-3">
                                <div className="flex flex-col justify-center items-center w-full h-full">
                                    <LockClosedIcon className="size-14" />
                                    <p>You don't have enough credits for this feature.</p>
                                    <Link href="/"
                                          className="bg-emerald-700 text-white mt-10 rounded px-2 py-3">
                                        Buy more credits
                                    </Link>
                                </div>
                            </div>
                        )}
                        <div className="flex flex-row justify-between items-center p-8 text-gray-400 border-b pb-4">
                            <p>{feature.description}</p>
                            <p className="text-sm italic text-right">
                                Requires {feature.required_credits} credits
                            </p>
                        </div>
                        {children}
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
