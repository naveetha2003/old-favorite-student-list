import StudentList from "./components/StudentList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-5">
           Favorite Student List
        </h1>

        <StudentList />
      </div>
    </div>
  );
}

export default App;