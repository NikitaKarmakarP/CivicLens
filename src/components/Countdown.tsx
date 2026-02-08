export default function Countdown({ targetDate }: { targetDate: string }) {
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                mins: Math.floor((difference / 1000 / 60) % 60),
            };
        }
        return timeLeft;
    };

    // Note: In a real app, you'd use useEffect to update this every second.
    // For this demo, we'll keep it static to avoid server/client hydration mismatch complexity 
    // without heavy client-side logic handling.
    const timeLeft = calculateTimeLeft() as any;

    if (!timeLeft.days) return <span className="text-red-600 font-bold">Expired</span>;

    return (
        <div className="flex gap-2 justify-center text-center">
            <div className="bg-red-50 rounded-lg p-2 min-w-[60px]">
                <div className="text-xl font-bold text-red-600">{timeLeft.days}</div>
                <div className="text-[10px] uppercase text-red-400">Days</div>
            </div>
            <div className="bg-red-50 rounded-lg p-2 min-w-[60px]">
                <div className="text-xl font-bold text-red-600">{timeLeft.hours}</div>
                <div className="text-[10px] uppercase text-red-400">Hrs</div>
            </div>
            <div className="bg-red-50 rounded-lg p-2 min-w-[60px]">
                <div className="text-xl font-bold text-red-600">{timeLeft.mins}</div>
                <div className="text-[10px] uppercase text-red-400">Mins</div>
            </div>
        </div>
    );
}
