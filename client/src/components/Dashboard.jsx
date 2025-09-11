import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/AuthSlice";
import { fetchBoards } from "../features/BoardsSlice"; // assumed action to fetch boards

function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { boards, loading, error } = useSelector((state) => state.boards);

  useEffect(() => {
    if (user) {
      dispatch(fetchBoards());
    }
  }, [dispatch, user]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-white shadow-md px-6 py-2">
        <div className="flex items-center">
          <span className="text-xl font-bold text-blue-700">Collab Kanban</span>
        </div>

        <div>
          {!user ? (
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Login
            </button>
          ) : (
            <button
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar: Collection of boards */}
        <aside className="w-64 bg-white shadow-md p-4">
          <h2 className="text-lg font-semibold mb-4">Boards</h2>
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500">Failed to load boards</p>
          ) : boards.length === 0 ? (
            <p className="text-gray-500">No boards found</p>
          ) : (
            <ul className="space-y-2">
              {boards.map((board) => (
                <li
                  key={board.id}
                  className="p-2 rounded hover:bg-blue-100 cursor-pointer"
                  // TODO: Add click handler for navigation
                >
                  {board.title}
                </li>
              ))}
            </ul>
          )}
        </aside>

        {/* Page Content */}
        <div className="flex-1 flex flex-col justify-start items-center mt-5">
          <h1 className="text-2xl text-gray-700 font-semibold mb-4 text-center">
            Your Boards
          </h1>
          <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-lg flex flex-col justify-center items-center">
            <input
              type="text"
              placeholder="New board name"
              className="bg-slate-400 h-10 w-full m-5 p-2 rounded text-center"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full text-3xl hover:bg-blue-700 flex justify-center items-center">
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
