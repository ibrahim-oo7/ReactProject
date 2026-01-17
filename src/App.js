import { BrowserRouter, Routes, Route } from "react-router-dom";
import Course from "./components/Course";
import CourseIntro from "./components/CourseIntro";
import Module1 from "./components/Module1";
import Module2 from "./components/Module2";
import QuizPage from "./components/QuizPage";
import ResultPage from "./components/Result";
import AllCourses from "./components/AllCourses";
import Ho from "./components/Ho";

function App() {
  return (
     <Routes>
      <Route path="/" element={<Ho />}></Route>
      <Route path="/course" element={<Course />}>
        <Route index element={<CourseIntro />} />
        <Route path="module1" element={<Module1 />} />
        <Route path="module2" element={<Module2 />} />
      </Route>

      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/result" element={<ResultPage />} />
      <Route path="/allCourses" element={<AllCourses />} />
    </Routes>
  );
}

export default App;
