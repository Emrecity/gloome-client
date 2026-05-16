import { useNavigate } from "react-router-dom";
import { routes } from "../../utils/routes";
import BackButton from "../../components/BackButton";

const ForgetPassword = () => {
  const navigate = useNavigate();
  return (
    <div className="container bg-slate-200 flex max-w-svw h-svh justify-center items-center">
      <div className="flex gap-x-5 drop-shadow-lg bg-slate-50 p-5 rounded-md">
        <div className="hidden sm:block sm:h-fit sm:max-w-sm bg-[#0966BC]">
          <img src="/logo.png" alt="login-image" className="animate-pulse" />
        </div>
        <div className="bg-slate-50 sm:min-w-76 flex flex-col justify-center">
          <div className="flex justify-between p-2 mx-2">
            <h1 className="text-subhead text-center ">Forget Password</h1>
            <BackButton />
          </div>
          <div className="p-2 m-2 text-primary rounded border border-[#0966BD] hover:border-[#ECCB10]">
            <label>Email: </label>
            <input
              className="outline-none"
              type="email"
              placeholder="example@example.com"
            />
          </div>
          <button
            onClick={() => navigate(routes.reset_password)}
            className="btn-primary"
          >
            Verify Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
