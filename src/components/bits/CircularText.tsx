interface CircularTextProps {
  text: string;
  className?: string;
}

// React Bits "CircularText": letters set on a ring that slowly spins.
const CircularText = ({ text, className = "" }: CircularTextProps) => {
  const letters = Array.from(text);
  const step = 360 / letters.length;

  return (
    <div className={`circular-text ${className}`} aria-hidden="true">
      {letters.map((letter, i) => (
        <span key={i} style={{ transform: `rotate(${i * step}deg)` }}>
          {letter}
        </span>
      ))}
    </div>
  );
};

export default CircularText;
