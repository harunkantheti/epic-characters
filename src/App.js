@ -206,8 +206,8 @@ const App = () => {
    }
  };

  // ADMIN VIEW
  if (showAdmin) {
  // ADMIN VIEW (only available in development)
  if (showAdmin && process.env.NODE_ENV === 'development') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
        <div className="max-w-4xl mx-auto">
@ -366,15 +366,17 @@ const App = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">No Characters Yet</h1>
          <p className="text-orange-700 mb-8">Click the settings icon to add characters</p>
          <button
            onClick={() => setShowAdmin(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg flex items-center gap-2 mx-auto"
          >
            <Settings size={20} />
            Open Admin Panel
          </button>
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Epic Characters</h1>
          <p className="text-orange-700 mb-8">Explore the heroes and villains of ancient epics</p>
          {process.env.NODE_ENV === 'development' && (
            <button
              onClick={() => setShowAdmin(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg flex items-center gap-2 mx-auto"
            >
              <Settings size={20} />
              Open Admin Panel
            </button>
          )}
        </div>
      </div>
    );
@ -388,12 +390,14 @@ const App = () => {
            <h1 className="text-4xl font-bold text-orange-900">Epic Characters</h1>
            <p className="text-orange-700">Discover the heroes and villains</p>
          </div>
          <button
            onClick={() => setShowAdmin(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg"
          >
            <Settings size={24} />
          </button>
          {process.env.NODE_ENV === 'development' && (
            <button
              onClick={() => setShowAdmin(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg"
            >
              <Settings size={24} />
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-2xl overflow-hidden mb-8">
