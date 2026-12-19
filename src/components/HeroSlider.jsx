import { useState,useEffect } from "react";
import slider1 from '../assets/slider1.jpg';
import slider2 from '../assets/slider2.jpeg';
import slider3 from '../assets/slider3.jpeg';

export default function HeroSlider (){
    const images =[slider1,slider2,slider3];

    const [currentIndex,setIndex] = useState(0);

    useEffect(()=>{
        const interval = setInterval(() =>{
            setIndex((prev) =>
                (prev + 1) % images.length
            );
        },3000);
        return () =>clearInterval (interval);
    },[images.length]);

    const nextSlide = ()=>{
        setIndex((prev) =>
        (prev +1 )% images.length
        );
    };

    const prevSlide = () =>{
        setIndex((prev) =>
            (prev -1 + images.length) % images.length
        );
    };

    return (
    <section className="relative w-full overflow-hidden">

      {/* Slider Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`
        }}
      >

        {images.map((image, index) => (

          <div
            key={index}
            className="min-w-full"
          >

            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-[450px] object-cover"
            />

          </div>

        ))}

      </div>

     <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
      >
        ❯
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">

        {images.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              currentIndex === index
                ? "bg-blue-600"
                : "bg-white"
            }`}
          />

        ))}

      </div>

    </section>
  );
};