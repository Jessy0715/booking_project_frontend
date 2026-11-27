import Login from "./pages/login";
import Register from "./pages/register";
import Admin from "./pages/admin";
import AdminCalendar from "./pages/adminCalendar";
import AdminDashboard from "./pages/adminDashboard";
import RoomInfo from "./pages/roomInfo";
import RoomReserve from "./pages/roomReserve";
import RentCalendar from "./components/rentCalendar";
import MyBookings from "./pages/myBookings";
import NotFound from "./pages/notFound";
const routes = [
  {
    path: "/",
    element: <RoomInfo />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
  {
    path: "/adminDashboard",
    element: <AdminDashboard />,
  },
  {
    path: "/adminCalendar",
    element: <AdminCalendar />,
  },
  {
    path: "/roomInfo",
    element: <RoomInfo />,
  },
  {
    path: "/roomReserve",
    element: <RoomReserve />,
  },
  {
    path: "/rentCalendar",
    element: <RentCalendar />,
  },
  {
    path: "/myBookings",
    element: <MyBookings />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
