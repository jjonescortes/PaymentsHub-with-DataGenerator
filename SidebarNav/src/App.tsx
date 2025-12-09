import SidebarNav from './SidebarNav'

function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-[220px]">
        <SidebarNav />
      </div>
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800">SidebarNav Component</h1>
        <p className="text-gray-600 mt-4">The sidebar navigation is displayed on the left.</p>
      </div>
    </div>
  )
}

export default App
