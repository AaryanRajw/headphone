export default function EchoLogo({ className = "" }: { className?: string }) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="8" />
                <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="8" />
                <circle cx="50" cy="50" r="15" stroke="white" strokeWidth="8" />
                <circle cx="50" cy="50" r="4" fill="white" />
            </svg>
            <span className="text-2xl font-bold tracking-tighter text-white font-sans">Echo</span>
        </div>
    );
}
