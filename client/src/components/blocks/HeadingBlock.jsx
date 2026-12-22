export default function HeadingBlock({ text, level = 2 }) {
  const Heading = level === 3 ? "h3" : level === 4 ? "h4" : "h2";
  return <Heading className="lesson-heading">{text}</Heading>;
}
