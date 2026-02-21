export function OrderDetailsSkeleton() {
    return (
        <div className="space-y-6 animate-pulse">
            {/* Header */}
            <div className="flex justify-between">
                <div>
                    <div className="h-4 w-24 bg-gray-200 rounded mb-2" />
                    <div className="h-8 w-48 bg-gray-200 rounded" />
                </div>
                <div className="flex gap-2">
                    <div className="h-10 w-32 bg-gray-200 rounded" />
                    <div className="h-10 w-10 bg-gray-200 rounded" />
                    <div className="h-10 w-10 bg-gray-200 rounded" />
                </div>
            </div>

            {/* Status Badge */}
            <div className="h-8 w-32 bg-gray-200 rounded-full" />

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Timeline Skeleton */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="h-6 w-40 bg-gray-200 rounded mb-4" />
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                                    <div className="flex-1">
                                        <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Items Skeleton */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="h-6 w-40 bg-gray-200 rounded mb-4" />
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex justify-between">
                                    <div className="h-4 w-48 bg-gray-200 rounded" />
                                    <div className="h-4 w-24 bg-gray-200 rounded" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Customer Skeleton */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="h-6 w-32 bg-gray-200 rounded mb-4" />
                        <div className="space-y-2">
                            <div className="h-4 w-40 bg-gray-200 rounded" />
                            <div className="h-4 w-32 bg-gray-200 rounded" />
                        </div>
                    </div>

                    {/* Summary Skeleton */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="h-6 w-32 bg-gray-200 rounded mb-4" />
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <div className="h-4 w-20 bg-gray-200 rounded" />
                                <div className="h-4 w-24 bg-gray-200 rounded" />
                            </div>
                            <div className="flex justify-between">
                                <div className="h-4 w-20 bg-gray-200 rounded" />
                                <div className="h-4 w-24 bg-gray-200 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
  }