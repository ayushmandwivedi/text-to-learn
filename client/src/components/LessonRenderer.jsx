import HeadingBlock from "./blocks/HeadingBlock";
import ParagraphBlock from "./blocks/ParagraphBlock";
import CodeBlock from "./blocks/CodeBlock";
import VideoBlock from "./blocks/VideoBlock";
import MCQBlock from "./blocks/MCQBlock";

export default function LessonRenderer({ content = [] }) {
  if (!content.length) {
    return (
      <div className="empty-lesson">
        <p>This lesson does not contain any content yet.</p>
      </div>
    );
  }

  return (
    <article className="lesson-renderer">
      {content.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "heading":
            return <HeadingBlock key={key} text={block.text} level={block.level} />;
          case "paragraph":
            return <ParagraphBlock key={key} text={block.text} />;
          case "code":
            return (
              <CodeBlock
                key={key}
                language={block.language}
                text={block.text}
              />
            );
          case "video":
            return (
              <VideoBlock
                key={key}
                query={block.query || block.url}
                videoId={block.videoId}
              />
            );
          case "mcq":
            return (
              <MCQBlock
                key={key}
                question={block.question}
                options={block.options}
                answer={block.answer}
                explanation={block.explanation}
              />
            );
          default:
            return (
              <ParagraphBlock
                key={key}
                text={block.text || "Unsupported lesson content block"}
              />
            );
        }
      })}
    </article>
  );
}
