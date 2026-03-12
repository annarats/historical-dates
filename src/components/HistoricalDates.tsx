import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { TimePeriod } from '../types';
import EventsSlider from './EventsSlider';
import CircleNav from './CircleNav';
import '../styles/main.scss';

interface Props {
    periods: TimePeriod[];
}

const HistoricalDates = ({ periods }: Props) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const activePeriod = periods[activeIndex];

    const startYearRef = useRef<HTMLSpanElement>(null);
    const endYearRef = useRef<HTMLSpanElement>(null);

    const animateYears = (from: TimePeriod, to: TimePeriod) => {
        const startObj = { value: from.startYear };
        gsap.to(startObj, {
            value: to.startYear,
            duration: 0.8,
            ease: 'power2.out',
            onUpdate: () => {
                if (startYearRef.current) {
                    startYearRef.current.textContent = String(Math.round(startObj.value));
                }
            },
        });

        const endObj = { value: from.endYear };
        gsap.to(endObj, {
            value: to.endYear,
            duration: 0.8,
            ease: 'power2.out',
            onUpdate: () => {
                if (endYearRef.current) {
                    endYearRef.current.textContent = String(Math.round(endObj.value));
                }
            },
        });
    };

    const handleSelect = (index: number) => {
        if (index === activeIndex) return;
        animateYears(periods[activeIndex], periods[index]);
        setActiveIndex(index);
    };

    const handlePrev = () => {
        if (activeIndex > 0) handleSelect(activeIndex - 1);
    };

    const handleNext = () => {
        if (activeIndex < periods.length - 1) handleSelect(activeIndex + 1);
    };

    return (
        <div className="historical-dates">

            <h1 className="historical-dates__title">
                <span className="historical-dates__title-text">Исторические даты</span>
            </h1>

            <div className="historical-dates__circle-section">
                <div className="historical-dates__years">
                    <span ref={startYearRef} className="historical-dates__year--start">
                        {activePeriod.startYear}
                    </span>
                    <span ref={endYearRef} className="historical-dates__year--end">
                        {activePeriod.endYear}
                    </span>
                </div>

                <CircleNav
                    periods={periods}
                    activeIndex={activeIndex}
                    onSelect={handleSelect}
                />
            </div>

            <div className="historical-dates__nav">
                <div className="historical-dates__nav-left">
                    <span className="historical-dates__counter">
                        {String(activeIndex + 1).padStart(2, '0')}/
                        {String(periods.length).padStart(2, '0')}
                    </span>
                    <div className="historical-dates__arrows">
                        <button onClick={handlePrev} disabled={activeIndex === 0}>{'<'}</button>
                        <button onClick={handleNext} disabled={activeIndex === periods.length - 1}>{'>'}</button>
                    </div>
                </div>
                <div className="historical-dates__dots">
                    {periods.map((_, i) => (
                        <button
                            key={i}
                            className={`historical-dates__dot${i === activeIndex ? ' historical-dates__dot--active' : ''}`}
                            onClick={() => handleSelect(i)}
                        />
                    ))}
                </div>
            </div>

            <EventsSlider events={activePeriod.events} />

        </div>
    );
};

export default HistoricalDates;