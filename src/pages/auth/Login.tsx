import { NavLink, useNavigate } from "react-router-dom";
import { routes } from "../../utils/routes";

const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="container bg-slate-200 flex max-w-svw h-svh justify-center items-center">
      <div className="sm:flex mx-3 sm:mx-0 sm:gap-x-5 drop-shadow-lg bg-slate-50 p-5 rounded-md">
        <div className="hidden sm:block sm:h-fit sm:max-w-sm bg-[#0966BC]">
          <img src="/logo.png" alt="login-image" className="animate-pulse" />
        </div>
        <div className="bg-slate-50 max-w-svw sm:min-w-76 flex flex-col justify-center">
          <h1 className="text-subhead text-center ">Welcome To Gloome</h1>
          <div className="p-2 m-2 text-primary rounded border border-[#0966BD] hover:border-[#ECCB10]">
            <label>Email: </label>
            <input
              className="outline-none"
              type="email"
              placeholder="example@example.com"
            />
          </div>
          <div className="p-2 m-2 text-primary rounded border border-[#0966BD] hover:border-[#ECCB10]">
            <label>Password: </label>
            <input
              className="outline-none"
              type="password"
              placeholder="********(8 Char)"
            />
          </div>
          <div className="flex justify-between px-3 text-[#0966BD]">
            <div className="text-sm">
              <input type="checkbox" id="check" />
              <label htmlFor="check">Remember me</label>
            </div>
            <small>
              <NavLink to={routes.forget_password}>Forget password</NavLink>
            </small>
          </div>
          <button
            onClick={() => navigate(routes.branch)}
            className="btn-primary"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
