import SubTitle from "@/components/ReusableSubTitle"

const StartUp = () => {
    return (
        <div className="flex flex-1/2 items-center justify-center h-fit relative">
            {/* <video src="./mallorca.MOV" width="50%" height="50%" autoPlay loop muted/> */}
            <video src="./mallorca4.MOV" autoPlay loop muted />
           <div className="flex absolute z-20 top-[90px] text-3xl font-bold text-[#000080]"> <SubTitle title=" Travel Blog om Mallorca Spain" /> </div>
            <div className=" flex w-[50%] h-[50%] absolute z-10 text-2xl text-indigo-500 justify-between">
                    <img  src="/andre3.jpeg" alt="image" width="50%" height="50%" className="object-cover rounded-l-4xl"/>
                    <img src="/both.jpeg" alt="image" width="50%" height="50%" className="object-cover"/>
                    <img src="/oliva2.jpeg" alt="image" width="50%" height="50%" className="object-cover rounded-r-4xl"/>
           
            </div>
        </div>
    )
}

export default StartUp