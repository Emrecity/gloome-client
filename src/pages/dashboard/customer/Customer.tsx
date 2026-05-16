import Card from "../../../components/Card";
import { useOutletContext } from "react-router-dom";
import { useState } from "react";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const customer = () => {
  const [darktheme] = useDarkTheme();
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [gender, setGender] = useState(" ");
  return (
    <div className="p-1">
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 my-5">
        <Card title={"18"} subtitle={"customer"} darktheme={darktheme} />
        <Card darktheme={darktheme} title={"7"} subtitle={"Male"} />
        <Card darktheme={darktheme} title={"11"} subtitle={"Female"} />
        <Card darktheme={darktheme} title={"4"} subtitle={"Difference"} />
      </div>
      <div className="flex justify-between items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Customer</h2>
        <button
          onClick={() => setShowCustomerForm(!showCustomerForm)}
          className="btn-primary-sm text-center"
        >
          <b className="text-xl">+</b> customer
        </button>
      </div>
      {showCustomerForm && (
        <div className="my-5 bg-slate-50 dark:bg-slate-700 dark:border dark:border-slate-400 px-3 py-2 rounded-md">
          <form>
            <h2 className="text-xl mb-5 border-b pb-2 text-primary">
              Customer Form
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
                <label htmlFor="gender" className="form-label">
                  Gender*
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full outline-none dark:text-slate-300 dark:bg-slate-700"
                >
                  <option value=" ">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="example@example.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="residence" className="form-label">
                  Residence
                </label>
                <input
                  type="text"
                  required
                  id="residence"
                  placeholder="Type residence here"
                />
              </div>
              <div className="form-field">
                <label htmlFor="residence" className="form-label">
                  Branch Name
                </label>
                <input
                  type="text"
                  required
                  disabled
                  id="residence"
                  placeholder="Branch Name"
                />
              </div>
            </div>
            {gender == "female" && (
              <div>
                <h2 className="text-xl my-5 border-b pb-2 text-primary">
                  Female Body Measurement
                </h2>
                <h3 className="text-primary">Upper Body</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 gap-2 sm:gap-4 my-3">
                  <div className="form-field">
                    <label htmlFor="neck-circumference" className="form-label">
                      Neck*
                    </label>
                    <input
                      type="number"
                      required
                      id="neck-circumference"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="chest-circumference" className="form-label">
                      Chest/Bust*
                    </label>
                    <input
                      type="number"
                      required
                      id="chest-circumference"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="shoulder-width" className="form-label">
                      Shoulder Width*
                    </label>
                    <input
                      type="number"
                      required
                      id="shoulder-width"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="under-bust" className="form-label">
                      Under Bust
                    </label>
                    <input
                      type="number"
                      required
                      id="under-bust"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="arm-length" className="form-label">
                      Arm length
                    </label>
                    <input
                      type="number"
                      required
                      id="arm-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sleeve-length" className="form-label">
                      Sleeve length
                    </label>
                    <input
                      type="number"
                      required
                      id="sleeve-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="torso-length" className="form-label">
                      Torso length
                    </label>
                    <input
                      type="number"
                      required
                      id="torso-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="nipple-nipple" className="form-label">
                      Nipple-Nipple
                    </label>
                    <input
                      type="number"
                      required
                      id="nipple-nipple"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="shoulder-waist" className="form-label">
                      Shoulder-Waist
                    </label>
                    <input
                      type="number"
                      required
                      id="nipple-nipple"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="shoulder-bust" className="form-label">
                      Shoulder-Bust
                    </label>
                    <input
                      type="number"
                      required
                      id="shoulder-bust"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                </div>
                <h3 className="text-primary ">Lower Body</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 gap-2 sm:gap-4 my-3">
                  <div className="form-field">
                    <label htmlFor="waist" className="form-label">
                      Waist Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="wrist"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="hip" className="form-label">
                      Hip Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="hip"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="trouser" className="form-label">
                      Calf Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="trouser"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="inseam" className="form-label">
                      Inseam Length
                    </label>
                    <input
                      type="number"
                      required
                      id="inseam"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="thigh" className="form-label">
                      Thigh Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="thigh"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="knee" className="form-label">
                      Knee Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="knee"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="ankle" className="form-label">
                      Ankle Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="ankle"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="rise" className="form-label">
                      Rise Length
                    </label>
                    <input
                      type="number"
                      required
                      id="rise"
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                </div>
              </div>
            )}
            {gender == "male" && (
              <div>
                <h2 className="text-xl my-5 border-b pb-2 text-primary">
                  Male Body Measurement
                </h2>
                <h3 className="text-primary">Upper Body</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 gap-2 sm:gap-4 my-3">
                  <div className="form-field">
                    <label htmlFor="neck-circumference" className="form-label">
                      Neck*
                    </label>
                    <input
                      type="number"
                      required
                      id="neck-circumference"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="chest-circumference" className="form-label">
                      Chest*
                    </label>
                    <input
                      type="number"
                      required
                      id="chest-circumference"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="shoulder-width" className="form-label">
                      Shoulder Width*
                    </label>
                    <input
                      type="number"
                      required
                      id="shoulder-width"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="neck-waist" className="form-label">
                      Neck-Waist
                    </label>
                    <input
                      type="number"
                      required
                      id="neck-waist"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="arm-length" className="form-label">
                      Arm length
                    </label>
                    <input
                      type="number"
                      required
                      id="arm-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sleeve-length" className="form-label">
                      Sleeve length
                    </label>
                    <input
                      type="number"
                      required
                      id="sleeve-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sleeve-length" className="form-label">
                      Sleeve length
                    </label>
                    <input
                      type="number"
                      required
                      id="sleeve-length"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="wrist" className="form-label">
                      Wrist Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="wrist"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                </div>
                <h3 className="text-primary ">Lower Body</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 gap-2 sm:gap-4 my-3">
                  <div className="form-field">
                    <label htmlFor="waist" className="form-label">
                      Waist Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="wrist"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="hip" className="form-label">
                      Hip Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="hip"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="trouser" className="form-label">
                      Trouser Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="trouser"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="inseam" className="form-label">
                      Inseam Length
                    </label>
                    <input
                      type="number"
                      required
                      id="inseam"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="thigh" className="form-label">
                      Thigh Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="thigh"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="knee" className="form-label">
                      Knee Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="knee"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="ankle" className="form-label">
                      Ankle Circumference
                    </label>
                    <input
                      type="number"
                      required
                      id="ankle"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <div className="form-field">
                    <label htmlFor="rise" className="form-label">
                      Rise Length
                    </label>
                    <input
                      type="number"
                      required
                      id="rise"
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                </div>
              </div>
            )}
            {gender != " " && (
              <div>
                <h3 className="text-primary">Extra Measurement</h3>
                <div className="grid sm:grid-cols-3 gap-2 mb-5">
                  <div className="form-field">
                    <label htmlFor="title" className="form-label">
                      Title/Name
                    </label>
                    <input
                      type="text"
                      required
                      id="title"
                      placeholder="Enter body part name"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="measurement" className="form-label">
                      Value
                    </label>
                    <input
                      type="number"
                      required
                      id="measurement"
                      min={0}
                      placeholder="0"
                      className="text-center"
                    />
                    <h2 className="form-label sm:pr-2">CM</h2>
                  </div>
                  <button className="w-full text-[#ECCB10] rounded-md bg-slate-400 hover:uppercase hover:bg-slate-600 dark:bg-gray-200 dark:text-black dark:hover:bg-gray-300">
                    <b className="text-xl"> + </b>extra
                  </button>
                </div>
              </div>
            )}
            <div className="flex place-content-center py-3 gap-5  dark:border-t dark:border-slate-300">
              <button className="btn-primary-sm">Save</button>
              <button className="btn-secondary-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}
      <div className="flex flex-col gap-y-3 sm:flex-row my-5 justify-between sm:items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Customer List</h2>
        <div className="flex gap-x-2 sm:border-x sm:px-2 text-primary border-sky-400 dark:border-slate-300">
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>gender</option>
            <option value="male">Male</option>
            <option value="male">Female</option>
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

export default customer;
