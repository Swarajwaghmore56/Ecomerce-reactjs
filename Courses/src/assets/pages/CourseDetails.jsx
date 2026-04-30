import { useParams } from "react-router-dom";
import courses from "../../data/Courses";
import LessonList from "../components/LessonList";

const CourseDetails = () => {
    const { id } = useParams();

    const course = courses.find((c) => c.id === parseInt(id));

    if (!course) return <h2>Course not found</h2>;

    return (
        <div>
            <h1>{course.title}</h1>
            <p>{course.instructor}</p>

            <LessonList lessons={course.lessons} courseId={course.id} />
        </div>
    );
};

export default CourseDetails;