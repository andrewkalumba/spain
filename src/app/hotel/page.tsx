'use client';

import HotelAbouts from "@/components/HotelAbouts";
import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import { Video, Zoom, Fullscreen, Download, Share } from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/styles.css";

type HotelProp = {
    video: string
    image: string
}

const Hotel = ({ video, image }: HotelProp) => {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    const HotelImages = [
        "mallorca5.MOV", "image1.jpg", "hotel.jpeg", "hotel1.jpeg",
        "mallorca4.MOV", "hotel2.jpeg", "hotel3.jpeg", "hotel4.jpeg",
        "hotel5.jpeg", "hotel6.MOV", "hotel7.jpeg", "hotel8.jpeg",
        "hotel9.jpeg", "hotel10.MOV", "hotel11.jpeg", "hotel12.jpeg",
        "hotel13.jpeg", "hotel14.jpeg", "hotel15.jpeg", "hotel16.jpeg",
        "mallorca1.MOV", "hotel17.jpeg", "hotel18.jpeg", "hotel19.jpeg",
        "hotel20.jpeg", "hotel21.jpeg", "hotel22.jpeg"
    ];

    const slides = HotelImages.map((file) => {
        const isVideo = file.toLowerCase().endsWith(".mov") || file.toLowerCase().endsWith(".mp4");
        return (
            isVideo ? {
                type: "video",
                sources: [{ src: `/${file}`, type: "video/mp4" }]
            } :
                {
                    type: "image",
                    src: `/${file}`,
                }
        )
    });

    return (

        <>
        <div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {HotelImages.map((file, i) => {
                    const isVideo = file.toLowerCase().endsWith(".mov") || file.toLowerCase().endsWith(".mp4");

                    return (
                        <div
                            key={i}
                            className="relative w-full h-64 cursor-pointer"
                            onClick={() => {
                                setOpen(true);
                                setIndex(i);
                            }}
                        >
                            {isVideo ? (
                                <video
                                    src={file}
                                    muted
                                    loop
                                    autoPlay
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <Image
                                    src={`/${file}`}
                                    alt={`Hotel image ${i}`}
                                    fill
                                    className="object-cover"
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                plugins={[Video, Zoom, Fullscreen, Download, Share]}
            />
        </div>
        <HotelAbouts/>
        </>
    );
};

export default Hotel;
