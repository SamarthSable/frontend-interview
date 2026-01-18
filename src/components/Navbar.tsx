import CreateBlogModal from "./CreateBlogModal";

const Navbar = () => {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          CA Monk Blogs
        </h1>

<div className="flex gap-6 items-center text-gray-700">
  <span className="cursor-pointer hover:text-blue-600 transition">
    Home
  </span>
  <span className="cursor-pointer hover:text-blue-600 transition">
    Categories
  </span>
  <span className="cursor-pointer hover:text-blue-600 transition">
    About
  </span>

  <CreateBlogModal />
</div>

      </div>
    </nav>
  );
};

export default Navbar;
