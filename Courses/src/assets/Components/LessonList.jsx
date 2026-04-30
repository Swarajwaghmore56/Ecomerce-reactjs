import { Link } from "react-router-dom";

const LessonList = ({ lessons, courseId }) => {
    return (
        <div>
            <h3>Lessons</h3>
            {lessons.map((lesson) => (
                <div key={lesson.id}>
                    <Link to={`/course/${courseId}/lesson/${lesson.id}`}>
                        {lesson.title}
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default LessonList;