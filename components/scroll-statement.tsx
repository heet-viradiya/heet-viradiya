/** Large text whose words light up one after another while scrolling past. */
export function ScrollStatement({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p
      className="scroll-statement font-title text-[clamp(1.875rem,1.1rem+3.1vw,4rem)] leading-[1.15]"
      style={{ "--words": words.length } as React.CSSProperties}
    >
      {words.map((word, index) => (
        <span
          key={index}
          style={{ "--i": index } as React.CSSProperties}
        >{`${word} `}</span>
      ))}
    </p>
  );
}
