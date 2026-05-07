import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div className="w-60 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl mb-6">Menu</h2>

      {role === "teacher" && (
        <>
          <Link to="/teacher" className="block mb-3">Dashboard</Link>
          <Link to="/upload" className="block mb-3">Upload</Link>
          <Link to="/my-content" className="block">My Content</Link>
        </>
      )}

      {role === "principal" && (
        <>
          <Link to="/principal" className="block mb-3">Dashboard</Link>
          <Link to="/approvals" className="block mb-3">Approvals</Link>
        </>
      )}
    </div>
  );
};

export default Sidebar;