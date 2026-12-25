import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full bg-orange-600 px-8 py-4 flex justify-between items-center shadow-md">
        <div className="flex flex-col">
          <Link to={"/"} className="text-3xl text-white font-bold ">
            Cravings
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to={"/login"}
            className="px-6 py-2.5 rounded-md text-white border border-transparent hover:border-white font-semibold "
          >
            Login
          </Link>
          <Link
            to={"/register"}
            className="px-7 py-2.5 rounded-md text-orange-600 border border-transparent hover:border-white bg-white  font-semibold hover:bg-transparent hover:text-white"
          >
            Register
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
