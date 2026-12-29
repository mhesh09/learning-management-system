import React, { useEffect, useState } from "react";
import QuizStart from "./components/QuizStartBlock";
import QuizQuestion from "./components/QuizQuestionBlock";
import QuizResult from "./components/QuizResultBlock";
import axios from "axios";
import {
  PostStartData,
  QuizInterface,
  ResultObject,
} from "./interface/Interface";
import QuizCertificate from "./components/QuizCertificateBlock";
import CourseLayout from "../../../layouts/CourseLayout";
import useAxios from "../../../hooks/useAxios";
import { useParams } from "react-router-dom";
import { Root } from "../interfaces/courseStart";
import { BASEURL } from "../../../utils/constants";

const Quiz: React.FC<QuizInterface> = () => {
  const { id, type } = useParams();
  const { data, token } = useAxios<Root>(`/courses/${id}/`, "get");
  const [tab, setTab] = useState(0);
  const [postData, setPostData] = useState<PostStartData | null>(null);
  const [num, setNum] = useState(0);
  const [postResult, setPostResult] = useState<ResultObject | null>(null);
  const [arrayAnswer, setArrayAnswer] = useState<any>([]);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [wrongAnswer, setWrongAnswer] = useState(0);
  const [quizId, setQuizId] = useState<any>(0);
  const [quizTitle, setQuizTitle] = useState<any>(null);

  // useEffect to change the type of the quiz depending using useParams type

  let searchParams = new URLSearchParams(document.location.search);
  let idQ = searchParams.get("id") ?? 0;
  useEffect(() => {
    let id = idQ;
    if (!data) {
      return;
    }
    // if (id) {
    if (type === "course") {
      setQuizId(data?.quiz?.quiz_id);
      setQuizTitle(data?.quiz?.title);
    } else if (type === "unit") {
      setQuizId(data?.course_unit![Number(id)]?.quiz?.quiz_id);
      setQuizTitle(data?.course_unit![Number(id)]?.quiz?.title);
    } else if (type === "chapter") {
      setQuizId(
        data?.course_unit![Number(id)]?.course_chapter![Number(id)]?.quiz
          ?.quiz_id
      );
      setQuizTitle(
        data?.course_unit![Number(id)]?.course_chapter![Number(id)]?.quiz?.title
      );
    } else {
      setQuizId(0);
    }
    // }
  }, [type, data, idQ]);

  useEffect(() => {
    setTab(0);
  }, [type]);

  const config = {
    headers: { Authorization: `Bearer ${token["access"]}` },
  };

  const handleNavigationButton = () => {
    if (tab === 0) {
      handleStartQuiz();
      setTab(1);
    } else if (tab === 1) {
      handleResultQuiz();
      setTab(2);
    } else if (tab === 2) {
      setTab(3);
    }
  };

  const handleStartQuiz = async () => {
    try {
      const response = await axios.post(
        BASEURL + "/lms/quiz/start/",
        { quiz: quizId },
        config
      );
      setPostData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleResultQuiz = async () => {
    if (postData) {
      const resultPayload = {
        session: postData?.session_id,
        submissions: arrayAnswer,
      };
      try {
        const response = await axios.post(
          BASEURL + "/lms/quiz/submit/",
          resultPayload,
          config
        );
        setPostResult(response.data);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handlePlayAgainButton = () => {
    setCorrectAnswer(0);
    setWrongAnswer(0);
    setPostData(null);
    setNum(0);
    setTab(0);
    setArrayAnswer([]);
  };

  return (
    <CourseLayout data={data!}>
      <div>
        {tab === 0 ? (
          <QuizStart
            quizId={quizId}
            quizTitle={quizTitle}
            setTab={setTab}
            handleNavigationButton={handleNavigationButton}
          />
        ) : tab === 1 ? (
          <QuizQuestion
            question={postData?.quiz?.quiz_question[num]?.text || ""}
            questionId={postData?.quiz?.quiz_question[num]?.id || 0}
            choices={postData?.quiz?.quiz_question[num]?.question_answer || []}
            numberOfQuestions={postData?.quiz?.quiz_question?.length || 0}
            handleResultQuiz={handleResultQuiz}
            setTab={setTab}
            handleNavigationButton={handleNavigationButton}
            num={num}
            setNum={setNum}
            totalNum={postData?.quiz?.quiz_question.length || 0}
            setArrayAnswer={setArrayAnswer}
            arrayAnswer={arrayAnswer}
            arrayAnswerId={arrayAnswer?.id}
          />
        ) : tab === 2 ? (
          <QuizResult
            setTab={setTab}
            handleNavigationButton={handleNavigationButton}
            points_earned={postResult?.points_earned || 0}
            total_correct={postResult?.total_correct || 0}
            total_incorrect={postResult?.total_incorrect || 0}
            total_questions={postResult?.total_questions || 0}
            handlePlayAgainButton={handlePlayAgainButton}
            correctAnswer={postResult?.total_correct || 0}
            wrongAnswer={postResult?.total_incorrect || 0}
          />
        ) : tab === 3 ? (
          <QuizCertificate
            setTab={setTab}
            handleNavigationButton={handleNavigationButton}
          />
        ) : (
          <></>
        )}
      </div>
    </CourseLayout>
  );
};

export default Quiz;
