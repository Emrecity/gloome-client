import { useNavigate } from "react-router-dom";
import { routes } from "../../utils/routes";
import BackButton from "../../components/BackButton";

const BranchSelect = () => {
  const navigate = useNavigate();
  return (
    <div className="container bg-slate-200 flex max-w-svw h-svh justify-center items-center">
      <div className="sm:flex mx-3 w-svw sm:max-w-fit  sm:mx-0 sm:gap-x-5 drop-shadow-lg bg-slate-50 p-5 rounded-md">
        <div className="hidden sm:block sm:h-fit sm:max-w-sm bg-[#0966BC]">
          <img src="/logo.png" alt="login-image" className="animate-pulse" />
        </div>
        <div className="bg-slate-50 sm:min-w-76 flex flex-col justify-center">
          <div className="flex justify-between p-2 mx-2">
            <h1 className="text-subhead text-center ">Select Branch</h1>
            <BackButton />
          </div>
          <div className="p-2 m-2  text-primary rounded border border-[#0966BD] hover:border-[#ECCB10]">
            <select className="outline-none w-full sm:min-w-full">
              <option value="branch3">Branch 1</option>
              <option value="branch3">Branch 2</option>
              <option value="branch3">Branch 3</option>
              <option value="branch3">Branch 4</option>
              <option value="branch3">Branch 5</option>
            </select>
          </div>
          <button
            onClick={() => navigate(routes.dashboard)}
            className="btn-primary"
          >
            Visit Branch
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchSelect;
