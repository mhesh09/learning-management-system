import React, { useState } from "react";
import { QuizQuestionInterface } from "../../interface/Interface";
import QuestionBlock from "./QuestionBlock";
import ShowAnswer from "./ShowAnswer";
import CustomCard from "../CustomCard/CustomCard";

const QuizQuestion: React.FC<QuizQuestionInterface> = ({
  handleNavigationButton,
  question,
  questionId,
  choices,
  num,
  setNum,
  totalNum,
  handleResultQuiz,
  numberOfQuestions,
  setArrayAnswer,
  arrayAnswer,
  arrayAnswerId,
}) => {
  const [rightAnswer, setRightAnswer] = useState(0);
  const [wrongAnswer, setWrongAnswer] = useState(0);
  const [checking, setChecking] = useState(false);
  const [isAnswer, setIsAnswer] = useState(false);
  const [answer, setAnswer] = useState({ id: "" });
  const [checkHide, setCheckHide] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  const handleAnswerCheck = () => {
    if (checking) {
      setChecking(false);
    } else {
      setChecking(true);
    }
    if (isAnswer) {
      setRightAnswer(rightAnswer + 1);
    } else {
      setWrongAnswer(wrongAnswer + 1);
    }
    let questionAnswer = {
      question: questionId,
      answer: [answer?.id],
    };
    setArrayAnswer([...arrayAnswer, questionAnswer]);
  };

  const handleNextButton = () => {
    setNum(num + 1);
    setChecking(false);
    if (num === (numberOfQuestions && numberOfQuestions - 1)) {
      handleResultQuiz();
      handleNavigationButton();
    }
    setCheckHide(true);
    setSelectedValue("");
  };

  const handleAnswerChange = (answer: any) => {
    setIsAnswer(answer.is_correct);
    setAnswer(answer);
  };

  return (
    <div>
      <CustomCard title="Quiz Time">
        <ShowAnswer
          num={num}
          totalNum={totalNum ? totalNum : 0}
          rightAnswer={rightAnswer}
          wrongAnswer={wrongAnswer}
        />
        <QuestionBlock
          question={question}
          questionId={questionId}
          choices={choices}
          checking={checking}
          onAnswer={handleAnswerChange}
          onCheck={handleAnswerCheck}
          onNext={handleNextButton}
          setRightAnswer={setRightAnswer}
          setWrongAnswer={setWrongAnswer}
          arrayAnswerId={arrayAnswerId}
          totalNum={totalNum ? totalNum : 0}
          num={num}
          checkHide={checkHide}
          setCheckHide={setCheckHide}
          selectedValue={selectedValue}
          setSelectedValue={setSelectedValue}
        />
      </CustomCard>
    </div>
  );
};

export default QuizQuestion;
