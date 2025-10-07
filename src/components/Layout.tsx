import { useState } from "react";
import cardBack from "/images/bg-card-back.png"
import cardFront from "/images/bg-card-front.png"
import cardLogo from "/images/card-logo.svg"
import Form from "./Form";
import { type Card } from "../types";
import Thanks from "./Thanks";

export default function Layout() {

    const [showThanks, setShowThanks] = useState(false);
    
    const [cardInfo, setCardInfo] = useState<Card>({
        number: "",
        holder: "",
        exp_year: "",
        exp_month: "",
        cvc: ""
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowThanks(true);
    }

    return (
        <div className="flex flex-col h-screen xl:flex-row">

            <div className="h-2/6 xl:h-full xl:w-2/5 relative">
                <img
                    src="/images/bg-main-mobile.png"
                    alt="background-mobile"
                    className="xl:hidden w-full h-full object-cover"
                />
                <img
                    src="/images/bg-main-desktop.png"
                    alt="background-desktop"
                    className="hidden xl:block w-full h-full object-cover"
                />

                <div className="absolute top-7 right-4 w-[320px] z-20 xl:top-[50%] xl:left-[70%]">
                    <div className="relative">
                        <img
                            src={cardBack}
                            alt="card back"
                            className="xl:scale-125"
                        />
                        <span
                            className="absolute text-white z-10 right-12 top-20 text-xs xl:scale-125"
                        >
                            {cardInfo.cvc ? cardInfo.cvc : "000"}
                        </span>
                    </div>
                </div>

                <div className="absolute w-[320px] top-32 left-4 z-20 xl:top-[30%] xl:left-[40%]">
                    <div className="relative">
                        <img
                            src={cardFront}
                            alt="card front"
                            className="xl:scale-125"
                        />
    
                        <img
                            src={cardLogo}
                            alt="card logo"
                            className="absolute w-16 top-6 left-6 xl:left-0 xl:top-5 z-2 xl:scale-125"
                        />

                        <span className="absolute text-white z-3 bottom-15 left-6 text-xl tracking-widest font-mono xl:scale-125">
                            {cardInfo.number ? cardInfo.number : "0000 0000 0000 0000"}
                        </span>

                        <div className="absolute text-white z-3 bottom-6 left-6 text-xs flex justify-between w-[85%] xl:scale-125">
                            <span className="overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-w-0">
                                {cardInfo.holder ? cardInfo.holder : "JANE APPLESEED"}
                            </span>
                            <span className="flex-shrink-0 ml-auto">
                                {cardInfo.exp_month ? cardInfo.exp_month : "00"}/{cardInfo.exp_year ? cardInfo.exp_year : "00"}
                            </span>
                        </div>

                    </div>
                </div>

            </div>


            <div className="h-3/4 bg-gray-100 xl:h-full xl:w-3/4 relative 
                            xl:z-30 [@media(min-width:1450px)]:z-0">
                {
                    showThanks ? <Thanks/> : 
                    <Form 
                    cardInfo={cardInfo} 
                    setCardInfo={setCardInfo}
                    handleSubmit={handleSubmit}
                    />
                }
            </div>
        </div>
    )
}