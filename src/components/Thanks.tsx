import completeIcon from "/images/icon-complete.svg"

export default function Thanks() {
    return (
        <div className="flex flex-col h-full items-center justify-center gap-6 p-4">
            <div className="flex flex-col items-center gap-6 max-w-md w-full">
                <img src={completeIcon} alt="Complete" className="size-24" />
                <h2 className="text-5xl font-bold text-center">Thank you!</h2>
                <p className="text-center text-gray-600">We've added your card details.</p>
                <button className="w-full bg-purple-950 text-white p-3 px-4 rounded-md hover:bg-purple-900 transition-colors">
                    Continue
                </button>
            </div>
        </div>
    );
}