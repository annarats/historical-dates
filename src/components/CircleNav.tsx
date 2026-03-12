import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TimePeriod } from '../types';

interface Props {
    periods: TimePeriod[];
    activeIndex: number;
    onSelect: (index: number) => void;
}

const RADIUS = 265;
const CENTER = 265;
const BASE_ANGLE = -60;

const CircleNav = ({ periods, activeIndex, onSelect }: Props) => {
    const pointRefs = useRef<(HTMLDivElement | null)[]>([]);
    const rotationRef = useRef(BASE_ANGLE);
    const currentRotationRef = useRef(BASE_ANGLE);

    const getPosition = (index: number, total: number, offset: number) => {
        const angleDeg = offset + (index * 360) / total;
        const angleRad = (angleDeg * Math.PI) / 180;
        const x = CENTER + RADIUS * Math.cos(angleRad);
        const y = CENTER + RADIUS * Math.sin(angleRad);
        return { x, y };
    };

    const updatePoints = (offset: number) => {
        pointRefs.current.forEach((el, i) => {
            if (!el) return;
            const { x, y } = getPosition(i, periods.length, offset);
            gsap.set(el, { left: x, top: y });
        });
    };

    useEffect(() => {
        const targetOffset = BASE_ANGLE - (activeIndex * 360) / periods.length;
        const startOffset = currentRotationRef.current;

        gsap.to(rotationRef, {
            current: targetOffset,
            duration: 0.8,
            ease: 'power2.inOut',
            onUpdate: () => {
                updatePoints(rotationRef.current);
            },
            onComplete: () => {
                currentRotationRef.current = targetOffset;
            },
        });
    }, [activeIndex]);

    const initialOffset = BASE_ANGLE - (activeIndex * 360) / periods.length;

    return (
        <div className="circle-nav">
            <div className="circle-nav__ring" />
            {periods.map((period, i) => {
                const { x, y } = getPosition(i, periods.length, initialOffset);
                const isActive = i === activeIndex;

                return (
                    <div
                        key={period.id}
                        ref={(el) => { pointRefs.current[i] = el; }}
                        className={`circle-nav__point${isActive ? ' circle-nav__point--active' : ''}`}
                        style={{ left: x, top: y }}
                        onClick={() => onSelect(i)}
                    >
                        <div className="circle-nav__point-dot">
                            <span className="circle-nav__point-label">{i + 1}</span>
                        </div>
                        {isActive && (
                            <span className="circle-nav__point-category">{period.category}</span>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default CircleNav;