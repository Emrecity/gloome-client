import { useState } from "react";

const Account = () => {
  const [page, setPage] = useState(1);
  return (
    <div className=" bg-slate-50 dark:bg-slate-700 p-3 rounded-md">
      <h3 className="text-header border-b border-sky-400 my-5 dark:border-slate-300 pb-5">
        Account Settings
      </h3>
      {page == 1 && (
        <div>
          <div
            className="flex justify-between p-1 border-b border-sky-400 my-5 dark:border-slate-300 place-items-center hover:opacity-65 text-normal hover:cursor-pointer"
            onClick={() => setPage(1)}
          >
            <div>
              <h1 className="text-xl text-primary">Business</h1>
              <p className="text-sm md:text-base">
                Business name, Address, Telephone,Logo
              </p>
            </div>
            <h1 className="text-2xl hidden lg:block">{">"}</h1>
          </div>
          <div
            className="flex justify-between p-1 border-b border-sky-400 my-5 dark:border-slate-300 place-items-center hover:opacity-65 text-normal hover:cursor-pointer"
            onClick={() => setPage(2)}
          >
            <div>
              <h1 className="text-xl text-primary">Branch </h1>
              <p className="text-sm md:text-base">
                add branch, edit branch, delete branch, update branch
              </p>
            </div>
            <h1 className="text-2xl hidden lg:block">{">"}</h1>
          </div>
          <div
            className="flex justify-between p-1 border-b border-sky-400 my-5 dark:border-slate-300 place-items-center hover:opacity-65 text-normal"
            onClick={() => setPage(3)}
          >
            <div>
              <h1 className="text-xl text-primary">Dress </h1>
              <p className="text-sm md:text-base">
                add dress, edit dress, delete dress,update dress
              </p>
            </div>
            <h1 className="text-2xl hidden lg:block">{">"}</h1>
          </div>
          <div
            className="flex justify-between p-1 border-b border-sky-400 my-5 dark:border-slate-300 place-items-center hover:opacity-65 text-normal hover:cursor-pointer"
            onClick={() => setPage(4)}
          >
            <div>
              <h1 className="text-xl text-primary">Payment</h1>
              <p className="text-sm md:text-base">
                add payment, edit Payment, delete payment, update payment
              </p>
            </div>
            <h1 className="text-2xl hidden lg:block">{">"}</h1>
          </div>
          <div
            className="flex justify-between p-1 border-b border-sky-400 my-5 dark:border-slate-300 place-items-center hover:opacity-65 text-normal hover:cursor-pointer"
            onClick={() => setPage(5)}
          >
            <div>
              <h1 className="text-xl text-primary">User </h1>
              <p className="text-sm md:text-base">
                add user, edit user, delete user, update user
              </p>
            </div>
            <h1 className="text-2xl hidden lg:block">{">"}</h1>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;
