import { Skeleton } from "@/components/ui/skeleton"


export const SkeletonOrderPage: React.FC = () => {
    return (
        <div className="flex justify-center">
            <div className="container min-h-dvh max-w-2xl space-y-4 overflow-auto rounded-3xl p-6 mb-10">
                <Skeleton className='h-7 w-48 ' />

                <div className="flex justify-end">
                    <Skeleton className='h-5 w-15 border' />
                </div>
                <div className="space-y-4 mb-10">
                    {Array.from({ length: 3 }).map((e, key) => (
                        <div key={key}>
                            <Skeleton className='w-full rounded-3xl'>

                                <Skeleton className='space-y-4 p-4'>
                                    <Skeleton className='h-6 w-10/12 bg-card/45' />
                                    <Skeleton className='h-6 w-10/12 bg-card/45' />
                                    <Skeleton className='h-6 w-44 bg-card/45' />

                                    {(key == 0 || key == 1) &&
                                        <div className="flex justify-end space-x-4">
                                            <Skeleton className='h-10 w-36 rounded-2xl border' />
                                        </div>
                                    }
                                </Skeleton>
                            </Skeleton>

                            {key == 1 &&
                                <div className="flex space-x-4 my-4">
                                    <Skeleton className='h-10 w-32 rounded-2xl border' />
                                    <Skeleton className='h-10 w-32 rounded-2xl border' />
                                    <Skeleton className='h-10 w-32 rounded-2xl border' />
                                </div>
                            }
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}