import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt, FaUserGraduate, FaChalkboardTeacher, FaSchool, FaLayerGroup,
  FaBook, FaCalendarCheck, FaClipboardList, FaChartBar, FaBuilding, FaCalendarAlt,
  FaMoneyBillWave, FaClock, FaBullhorn, FaCalendarTimes, FaBookOpen, FaBus
} from "react-icons/fa";

const items = [
  ["/dashboard", "Dashboard", FaTachometerAlt],
  ["/institutes", "Institutes", FaBuilding],
  ["/academic-years", "Academic Years", FaCalendarAlt],
  ["/students", "Students", FaUserGraduate],
  ["/teachers", "Teachers", FaChalkboardTeacher],
  ["/classes", "Classes", FaSchool],
  ["/sections", "Sections", FaLayerGroup],
  ["/subjects", "Subjects", FaBook],
  ["/attendance", "Attendance", FaCalendarCheck],
  ["/timetable", "Timetable", FaClock],
  ["/exams", "Exams", FaClipboardList],
  ["/results", "Results", FaChartBar],
  ["/fees", "Fees", FaMoneyBillWave],
  ["/notices", "Notices", FaBullhorn],
  ["/leaves", "Leaves", FaCalendarTimes],
  ["/library", "Library", FaBookOpen],
  ["/transport", "Transport", FaBus],
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>School ERP</h3>
      <nav>
        {items.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            <Icon /> <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
