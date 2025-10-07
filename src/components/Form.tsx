import { useCardValidation } from "../hooks/useCardValidation";
import { type Card } from "../types";

interface FormProps {
    cardInfo: Card,
    setCardInfo: React.Dispatch<React.SetStateAction<Card>>
    handleSubmit: (e: React.FormEvent) => void
}


export default function Form({ cardInfo, setCardInfo, handleSubmit }: FormProps) {

    const { validateAndFormat } = useCardValidation();

    const isFormComplete = Object.values(cardInfo).every(value => value.trim() !== '')

    const handleCardInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const processedValue = validateAndFormat(name as keyof Card, value);
        setCardInfo((prev) => ({
            ...prev,
            [name]: processedValue
        }))
    }

    return (
        <form 
        onSubmit={handleSubmit}
        className="flex flex-col pt-20 items-center h-full gap-4 p-4 md:flex md:justify-center">
            <div className="flex flex-col w-full max-w-md gap-4">
                <label className="text-xs font-bold tracking-widest text-purple-950">CARDHOLDER NAME</label>
                <input
                    name="holder"
                    type="text"
                    placeholder="e.g. Jane Appleseed"
                    className="p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-purple-950"
                    maxLength={25}
                    value={cardInfo.holder}
                    onChange={(e) => handleCardInfoChange(e)}
                />
            </div>

            <div className="flex flex-col w-full max-w-md gap-4">
                <label className="text-xs font-bold text-purple-950 tracking-widest">CARD NUMBER</label>
                <input
                    name="number"
                    type="text"
                    placeholder="e.g. 1234 5678 9123 0000"
                    className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-950"
                    maxLength={19}
                    value={cardInfo.number}
                    onChange={(e) => handleCardInfoChange(e)}
                />


            </div>
            <div className="w-full max-w-md gap-4">

                <span className="flex mb-2 gap-13">
                    <label htmlFor="exp-date" className="text-xs font-bold text-purple-950 tracking-widest">EXP. DATE (MM/YY)</label>
                    <label htmlFor="cvc" className="text-xs font-bold text-purple-950 tracking-widest">CVC</label>
                </span>

                <div className=" flex gap-2">
                    <input
                        name="exp_month"
                        type="text"
                        placeholder="MM"
                        className="w-1/4 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-950"
                        maxLength={2}
                        value={cardInfo.exp_month}
                        onChange={(e) => handleCardInfoChange(e)}
                    />
                    <input
                        name="exp_year"
                        type="text"
                        placeholder="YY"
                        className="w-1/4 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-950"
                        maxLength={2}
                        value={cardInfo.exp_year}
                        onChange={(e) => handleCardInfoChange(e)}
                    />
                    <input
                        name="cvc"
                        type="text"
                        placeholder="e.g. 123"
                        className="w-2/4 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-950"
                        maxLength={3}
                        value={cardInfo.cvc}
                        onChange={(e) => handleCardInfoChange(e)}
                    />
                </div>

                <div className="flex justify-center mt-6">
                    <button
                        disabled={!isFormComplete}
                        className={`w-full rounded-md transition-colors  p-3 text-white bg-purple-950 
                        ${!isFormComplete ? 'opacity-50 cursor-not-allowed' : ' hover:bg-purple-800 hover:cursor-pointer'}`}>
                        Confirm
                    </button>
                </div>

            </div>
        </form>
    )
}
