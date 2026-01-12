import { FaPhoneAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import "./Header.css";

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar__inner">
        <span>
          <FaPhoneAlt /> Phone Number : +91 98765 43210
        </span>
        <span>
          <FaMapMarkerAlt /> Location : Bengaluru, Karnataka, India
        </span>
        <span>
          <FaClock /> Mon - Fri : 9:00 am - 6:00 pm
        </span>
      </div>
    </div>
  );
}
