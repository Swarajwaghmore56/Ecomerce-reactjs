import { useParams } from "react-router-dom";
import courses from "../../data/Courses";

function LessonView() {
  const { courseId, lessonId } = useParams();

  const course = courses.find((c) => c.id == courseId);
  const lesson = course.lessons.find((l) => l.id == lessonId);

  return (
    <div className="container mt-3">
      <h2>{lesson.title}</h2>
      <p>{lesson.content}</p>
    </div>
  );
}

export default LessonView;