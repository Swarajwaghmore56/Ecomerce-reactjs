import CourseList from "../components/List";
import courses from "../../data/Courses";

function Home() {
  return (
    <div className="container mt-3">
      <h2>Courses</h2>
      <CourseList courses={courses} />
    </div>
  );
}

export default Home;