import CourseSidebar from "./CourseSidebar";
import { Outlet } from "react-router-dom";
import Header from "./Header";

const Course = () => {
  return (
    <>
    <Header/>
    <div className="course-layout">
      <CourseSidebar />
      <div className="course-content">
        <Outlet />
      </div>
    </div></>
  );
};

export default Course;
