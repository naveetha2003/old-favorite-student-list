import { useStudent } from "../context/StudentContext";

function Student() {
  const { students, favorites, addFavorite, removeFavorite } = useStudent();

  return (
    <div className="space-y-6">

      {/* ALL STUDENTS */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-gray-700">
          All Students
        </h2>

        <div className="space-y-3">
          {students.map((student) => (
            <div
              key={student.id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border"
            >
              <div>
                <h3 className="font-bold">{student.name}</h3>
                <p className="text-sm text-gray-500">{student.course}</p>
              </div>

              <button
                onClick={() => addFavorite(student)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                ❤️ Add
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAVORITES */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-green-600">
          ⭐ Favorites
        </h2>

        <div className="space-y-3">
          {favorites.length === 0 ? (
            <p className="text-gray-400">No favorites yet</p>
          ) : (
            favorites.map((student) => (
              <div
                key={student.id}
                className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200"
              >
                <div>
                  <h3 className="font-bold">{student.name}</h3>
                  <p className="text-sm text-gray-500">{student.course}</p>
                </div>

                <button
                  onClick={() => removeFavorite(student.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                   Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

export default Student;