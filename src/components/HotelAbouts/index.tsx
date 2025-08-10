import mallorcaData from "@/data/mallorcaData";
import Image from "next/image";
import { useState } from "react"

const HotelAbouts = () => {
    const SpanishData = mallorcaData.map((item, index) => (
        <div key={index}>
            {`name: ${item.hotel.name} description: ${item.hotel.description} highlight: ${item.hotel.highlights?.join(", ")} location: ${item.hotel.location}`}
        </div>
    ));

    const Activities = mallorcaData.map((item, index) => (
        <div key={index}>
            {`activities: ${item.hotel.name} ${item.favoriteMoments.map((item, index) =>
                <>
                    <div key={index}>{`moment: ${item.moment}`}</div>
                    <Image src={item.image} alt="image Content" width={50} height={50} />

                </>
            )}`}
        </div>
    ));

    const [currentView, setCurrentView] = useState<"spanishData" | "activities">("spanishData");

    return (
        <section className=" bg-[#A9DEF9] text-blue-950 ">
            <div className="flex justify-center gap-8 items-center text-xl rounded-4xl" >
                <button className="cursor-pointer "  onClick={() => setCurrentView("spanishData")}>Spanish</button>

                <button className="cursor-pointer " onClick={() => setCurrentView("activities")}>Activities</button>
            </div>
            {currentView === "spanishData" ? SpanishData : Activities}

        </section>

    );
};

export default HotelAbouts;
