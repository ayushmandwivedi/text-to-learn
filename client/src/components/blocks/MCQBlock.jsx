import { useState } from "react";

export default function MCQBlock({ question, options = [], answer, explanation }) {
  const [selected, setSelected] = useState(null);
  const answered = selected !== null;

  return (
    <fieldset className="mcq-block">
      <legend>{question}</legend>
      <div className="mcq-options">
        {options.map((option, index) => {
          const isCorrect = index === answer;
          const isSelected = index === selected;
          let status = "";
          if (answered && isCorrect) status = "correct";
          if (answered && isSelected && !isCorrect) status = "incorrect";

          return (
            <label className={`mcq-option ${status}`} key={`${option}-${index}`}>
              <input
                type="radio"
                name={question}
                checked={isSelected}
                onChange={() => setSelected(index)}
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
      {answered && (
        <p className={selected === answer ? "mcq-result correct" : "mcq-result incorrect"}>
          {selected === answer ? "Correct. " : "Not quite. "}
          {explanation}
        </p>
      )}
    </fieldset>
  );
}
