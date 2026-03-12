import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { HistoricalEvent } from '../types';

interface Props {
    events: HistoricalEvent[];
}

const EventsSlider = ({ events }: Props) => {
    const swiperRef = useRef<SwiperType | null>(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    useEffect(() => {
        if (swiperRef.current) {
            swiperRef.current.slideTo(0);
            setIsBeginning(true);
            setIsEnd(swiperRef.current.isEnd);
        }
    }, [events]);

    const handlePrev = () => swiperRef.current?.slidePrev();
    const handleNext = () => swiperRef.current?.slideNext();

    const handleSlideChange = (swiper: SwiperType) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <div className="events-slider">
            {!isBeginning && (
                <button className="events-slider__prev" onClick={handlePrev}>{'<'}</button>
            )}
            <Swiper
                slidesPerView="auto"
                spaceBetween={80}
                breakpoints={{
                    0: { spaceBetween: 25 },
                    769: { spaceBetween: 80 },
                }}
                watchSlidesProgress={true}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                    setIsEnd(swiper.isEnd);
                    setIsBeginning(swiper.isBeginning);
                }}
                onSlideChange={handleSlideChange}
            >
                {events.map((event, index) => {
                    const widths = [320, 400, 320];
                    const width = widths[index % widths.length];
                    return (
                        <SwiperSlide key={event.year} style={{ width }}>
                            <div className="events-slider__item">
                                <div className="events-slider__year">{event.year}</div>
                                <div className="events-slider__text">{event.description}</div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
            {!isEnd && (
                <button className="events-slider__next" onClick={handleNext}>{'>'}</button>
            )}
        </div>
    );
};

export default EventsSlider;