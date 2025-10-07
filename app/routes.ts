import { index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route('student', 'routes/student.tsx'),
    route('list', 'routes/list.tsx')
];

