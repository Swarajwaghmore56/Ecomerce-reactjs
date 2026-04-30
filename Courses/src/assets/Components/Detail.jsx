import { useParams, Link } from "react-router-dom";
import courses from "../../data/Courses";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((c) => c.id == id);

  return (
    <div className="container mt-3">
      <h2>{course.title}</h2>
      <p>{course.instructor}</p>

      <h4>Lessons</h4>
      {course.lessons.map((l) => (
        <div key={l.id}>
          <Link to={`/course/${course.id}/lesson/${l.id}`}>
            {l.title}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default CourseDetails;