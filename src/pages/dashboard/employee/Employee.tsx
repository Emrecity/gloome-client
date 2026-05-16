import { useOutletContext } from "react-router-dom";
import Card from "../../../components/Card";
import { useState } from "react";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const Employee = () => {
  const [darktheme] = useDarkTheme();
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);

  return (
    <div className="p-1">
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 my-5">
        <Card darktheme={darktheme} title={"12"} subtitle={"Employee"} />
        <Card darktheme={darktheme} title={"7"} subtitle={"Male"} />
        <Card darktheme={darktheme} title={"5"} subtitle={"Female"} />
        <Card darktheme={darktheme} title={"3"} subtitle={"User"} />
      </div>
      <div className="flex justify-between items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Employee</h2>
        <button
          onClick={() => setShowEmployeeForm(!showEmployeeForm)}
          className="btn-primary-sm text-center"
        >
          <b className="text-xl">+</b> employee
        </button>
      </div>
      {showEmployeeForm && (
        <div className="my-5 bg-slate-50 dark:bg-slate-700 dark:border dark:border-slate-400 px-3 py-2 rounded-md">
          <form>
            <h2 className="text-xl mb-5 border-b pb-2 text-primary">
              Employee Form
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-2 sm:gap-4 my-3">
              <div className="form-field">
                <label htmlFor="fullname" className="form-label">
                  Full Name*
                </label>
                <input
                  type="text"
                  required
                  id="fullname"
                  placeholder="Type full name here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email*
                </label>
                <input
                  type="email"
                  required
                  id="email"
                  placeholder="example@example.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="gender" className="form-label">
                  Gender*
                </label>
                <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
                  <option value=" ">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="phone" className="form-label">
                  Contact*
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
                  Residence*
                </label>
                <input
                  type="text"
                  required
                  id="residence"
                  placeholder="Type residence here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="role" className="form-label">
                  Role*
                </label>
                <select
                  id="role"
                  className="w-full outline-none dark:text-slate-300 dark:bg-slate-700"
                >
                  <option value="2">Branch Manager/Manageress</option>
                  <option value="3">System User</option>
                  <option selected value="4">
                    Normal Employee
                  </option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="dateOfAdmission" className="form-label">
                  Employement Date
                </label>
                <input type="date" required id="dateOfAdmission" />
              </div>
              <div className="form-field">
                <label htmlFor="dateOfcompletion" className="form-label">
                  Completion Date
                </label>
                <input type="date" required id="dateOfcompletion" />
              </div>
              <div className="form-field">
                <label htmlFor="level" className="form-label">
                  Level*
                </label>
                <select
                  id="level"
                  className="w-full outline-none dark:text-slate-300 dark:bg-slate-700"
                >
                  <option value="1">100</option>
                  <option value="2">200</option>
                  <option value="3">300</option>
                  <option value="4">400</option>
                  <option value="5">Assistance</option>
                </select>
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
        <h2 className="text-primary">Employee List</h2>
        <div className="flex gap-x-2 sm:border-x sm:px-2 text-primary border-sky-400 dark:border-slate-300">
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>gender</option>
            <option value="male">Male</option>
            <option value="male">Female</option>
          </select>
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>level</option>
            <option value="100">100</option>
            <option value="200">200</option>
            <option value="300">300</option>
            <option value="400">400</option>
            <option value="assistance">Assistance</option>
          </select>
          <select className="w-full sm:ml-1 outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>role</option>
            <option value="2">Managerial</option>
            <option value="3">User</option>
            <option value="4">Normal</option>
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

export default Employee;
