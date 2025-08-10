import Carousel from "@/components/Carousel"
import mallorcaData from "../../data/mallorcaData"

const Andrew = () => {
    const NewData = mallorcaData
    return (
        <div>
            <div className="top-0 left-0 w-full h-[400px] -z-10 overflow-hidden">
                <img src="/andre4.JPG" alt="sunset" className="w-full h-fit object-cover" />
            </div>
            <Carousel />
            {NewData.map((data, index) => <div key={index}>
                {/* <div>{data.destination}</div>
                <div>{data.hotel.name}</div>
                 <div>{data.hotel.description}</div> */}
                <div className="grid gap-4">
                    {data.activities.natureAndWater.map((item, index) => (
                        <div className="relative" key={index}>
                            {Object.entries(item).map(([key, value]) => (
                                <div key={key}> {key}:
                                    {key === "image" ? (
                                        <img src={value} alt={item.title} className="w-64 h-auto mt-2" />
                                    ) : (
                                        <span>{value}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>)}
        </div>
    )
}
export default Andrew