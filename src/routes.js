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
import RequireAdmin from "./components/RequireAdmin";
import RequireLogin from "./components/RequireLogin";
import Favorites from "./pages/favorites";
import AiRecommend from "./pages/aiRecommend";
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
    element: <RequireAdmin><Admin /></RequireAdmin>,
  },
  {
    path: "/adminDashboard",
    element: <RequireAdmin><AdminDashboard /></RequireAdmin>,
  },
  {
    path: "/adminCalendar",
    element: <RequireAdmin><AdminCalendar /></RequireAdmin>,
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
    path: "/favorites",
    element: <RequireLogin><Favorites /></RequireLogin>,
  },
  {
    path: "/aiRecommend",
    element: <RequireLogin><AiRecommend /></RequireLogin>,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
