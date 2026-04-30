import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  return (
    <div className="d-flex flex-wrap">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}

export default CourseList;