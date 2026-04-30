import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="card m-2 p-3" style={{ width: "18rem" }}>
      <h5>{course.title}</h5>
      <p>{course.instructor}</p>
      <p>{course.description}</p>

      <Link to={`/course/${course.id}`} className="btn btn-primary">
        View Course
      </Link>
    </div>
  );
}

export default CourseCard;