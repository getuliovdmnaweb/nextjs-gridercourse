import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex flex-row items-center px-8 py-4 ">
      <nav className="flex flex-row w-full  items-center justify-between">
        <Link className="text-white font-bold text-3xl" href="/">
          Home
        </Link>
        <div className="flex gap-4">
          <Link className="text-white hover:text-cyan-800" href="/performance">
            Performance
          </Link>
          <Link className="text-white hover:text-cyan-800" href="/reliability">
            Reliability
          </Link>
          <Link className="text-white hover:text-cyan-800" href="/scale">
            Scale
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
