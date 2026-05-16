import { useOutletContext } from "react-router-dom";
import Card from "../../../components/Card";
import { useState } from "react";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const Branch = () => {
  const [darktheme] = useDarkTheme();
  const [showBranchForm, setShowBranchForm] = useState(false);

  return (
    <div className="p-1">
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 my-5">
        <Card darktheme={darktheme} title={"3"} subtitle={"Branch"} />
        <Card darktheme={darktheme} title={"1"} subtitle={"Current"} />
        <Card darktheme={darktheme} title={"2"} subtitle={"Active"} />
        <Card darktheme={darktheme} title={"1"} subtitle={"Inactive"} />
      </div>
      <div className="flex justify-between items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Branch</h2>
        <button
          onClick={() => setShowBranchForm(!showBranchForm)}
          className="btn-primary-sm text-center"
        >
          <b className="text-xl">+</b> branch
        </button>
      </div>
      {showBranchForm && (
        <div className="my-5 bg-slate-50 dark:bg-slate-700 dark:border dark:border-slate-400 px-3 py-2 rounded-md">
          <form>
            <h2 className="text-xl mb-5 border-b pb-2 text-primary">
              Branch Form
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 gap-2 sm:gap-4 my-3">
              <div className="form-field">
                <label htmlFor="branch-name" className="form-label">
                  Branch Name*
                </label>
                <input
                  type="text"
                  required
                  id="branch-name"
                  placeholder="Type branch name here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="address" className="form-label">
                  Branch Address*
                </label>
                <input
                  type="text"
                  required
                  id="address"
                  placeholder="Type branch address"
                />
              </div>
              <div className="form-field">
                <label htmlFor="managerial" className="form-label">
                  Managerial Name*
                </label>
                <input
                  type="text"
                  required
                  id="managerial"
                  placeholder="Type Manager's name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="gender" className="form-label">
                  Managerial Gender*
                </label>
                <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
                  <option value=" ">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="phone" className="form-label">
                  Managerial Contact*
                </label>
                <input
                  type="text"
                  required
                  id="phone"
                  maxLength={14}
                  placeholder="059-234-0000"
                />
              </div>
              <div className="form-field">
                <label htmlFor="residence" className="form-label">
                  Managerial Residence*
                </label>
                <input
                  type="text"
                  required
                  id="residence"
                  placeholder="Type residence here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Managerial Email*
                </label>
                <input
                  type="email"
                  required
                  id="email"
                  placeholder="Type residence here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="dateOfAdmission" className="form-label">
                  Employement Date
                </label>
                <input type="date" required id="dateOfAdmission" />
              </div>
            </div>
            <div className="flex place-content-center py-3 gap-5  dark:border-t dark:border-slate-300">
              <button className="btn-primary-sm">Save</button>
              <button className="btn-secondary-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}
      <div className="flex flex-col gap-y-3 sm:flex-row my-5 justify-between sm:items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Branch List</h2>
        <div className="flex gap-x-2 sm:border-x sm:px-2 text-primary border-sky-400 dark:border-slate-300">
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <input
          type="search"
          placeholder="search keyword..."
          className=" dark:bg-slate-900 sm:w-sm lg:w-72 border-x-2 px-2 dark:border-0 rounded-md p-2 shadow-[10] text-[#0966BD]"
        />
      </div>
      <div className="bg-slate-50 h-32 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md text-center flex justify-center items-center">
        <h1 className="text-secondary animate-ping transition ease-in-out duration-300">
          ...Empty List..
        </h1>
      </div>
    </div>
  );
};

export default Branch;
