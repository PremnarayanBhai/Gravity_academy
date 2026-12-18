// Real academy photographs, cropped from the supplied screenshots by scripts/process-images.mjs.
// Before public launch: confirm permission to publish identifiable students (see README).
import facultyPortrait from "../../public/images/faculty/faculty-portrait.webp";
import classroomLearning from "../../public/images/academy/classroom-learning.webp";
import studentsClassroom from "../../public/images/gallery/students-classroom.webp";
import academyEntrance from "../../public/images/gallery/academy-entrance.webp";

export const photos = {
  faculty: {
    src: facultyPortrait,
    alt: "A Gravity Academy faculty member in a navy Gravity Academy polo shirt and glasses, smiling in a bright office.",
  },
  classroom: {
    src: classroomLearning,
    alt: "Students writing in their notebooks at desks in a Gravity Academy classroom while a teacher helps a student.",
  },
  students: {
    src: studentsClassroom,
    alt: "A full Gravity Academy classroom of students seated in rows, looking towards the front of the class.",
  },
  entrance: {
    src: academyEntrance,
    alt: "The glass entrance of Gravity Academy with the academy banner and a features poster above the door.",
  },
};

export const gallery = [
  { ...photos.classroom, caption: "Classroom learning", note: "Guided practice at the desk" },
  { ...photos.students, caption: "Students in session", note: "A full classroom, ready to learn" },
  { ...photos.entrance, caption: "Academy entrance", note: "Welcome to Gravity Academy" },
];
