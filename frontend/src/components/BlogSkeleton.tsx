interface BlogSkeletonProps {
    variant?: "card" | "full";
}

function SkeletonLine({ className }: { className: string }) {
    return <div className={`animate-pulse rounded bg-slate-200 ${className}`} />;
}

export default function BlogSkeleton({ variant = "card" }: BlogSkeletonProps) {
    if (variant === "full") {
        return (
            <div role="status" aria-label="Loading blog" aria-busy="true">
                <div className="grid grid-cols-12 px-10 w-full max-w-screen-xl pt-12">
                    <div className="col-span-8 pr-8">
                        <SkeletonLine className="h-12 w-4/5" />
                        <SkeletonLine className="mt-4 h-4 w-40" />
                        <div className="mt-8 space-y-3">
                            <SkeletonLine className="h-4 w-full" />
                            <SkeletonLine className="h-4 w-full" />
                            <SkeletonLine className="h-4 w-11/12" />
                            <SkeletonLine className="h-4 w-full" />
                            <SkeletonLine className="h-4 w-3/4" />
                        </div>
                    </div>
                    <div className="col-span-4">
                        <SkeletonLine className="h-4 w-16" />
                        <div className="mt-4 flex items-center">
                            <SkeletonLine className="h-10 w-10 rounded-full" />
                            <div className="ml-4 space-y-2">
                                <SkeletonLine className="h-5 w-32" />
                                <SkeletonLine className="h-4 w-40" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            role="status"
            aria-label="Loading blogs"
            aria-busy="true"
            className="w-screen max-w-screen-lg border-b border-slate-400 p-4"
        >
            <div className="flex items-center">
                <SkeletonLine className="h-6 w-6 rounded-full" />
                <SkeletonLine className="ml-2 h-4 w-28" />
                <SkeletonLine className="ml-4 h-3 w-3 rounded-full" />
                <SkeletonLine className="ml-2 h-4 w-24" />
            </div>
            <SkeletonLine className="mt-4 h-6 w-3/5" />
            <div className="mt-3 space-y-2">
                <SkeletonLine className="h-4 w-full" />
                <SkeletonLine className="h-4 w-4/5" />
            </div>
            <SkeletonLine className="mt-4 h-4 w-20" />
        </div>
    );
}