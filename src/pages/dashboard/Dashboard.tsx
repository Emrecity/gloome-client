import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { routes } from "../../utils/routes";

const Dashboard = () => {
  const [showSideBar, setShowSideBar] = useState<boolean>(false);
  const [showSubNav, setShowSubNav] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState(routes.dashboard);
  const [darktheme, setDarkTheme] = useState<boolean>(true);

  return (
    <div
      className={`gap-5 max-w-svw dark:bg-slate-900 bg-gray-200 ${darktheme ? "dark" : ""}`}
    >
      <div className="flex gap-x-3">
        {showSideBar && (
          <section className="fixed flex flex-col min-h-screen justify-between w-[50svw] sm:w-56 sm:relative sm:min-h-svh dark:bg-slate-700 bg-slate-50 rounded-xl z-20 sm:z-0 p-10 border border-sky-400 ">
            <div className="flex flex-col gap-4 fixed top-6">
              <div className="flex justify-between gap-x-4 place-items-center">
                <h4 className="text-header">Gloome</h4>
                <h5
                  className="text-slate-500 dark:text-slate-300 hover:cursor-pointer"
                  onClick={() => setShowSideBar(!showSideBar)}
                >
                  X
                </h5>
              </div>
              <p className="border-y border-amber-300 dark:border-[#0966BD] text-amber-400 dark:text-[#0966BD]">
                Branch Name
              </p>
            </div>
            <aside className="flex fixed top-[27svh] md:top-[26svh] lg:top-[29svh] flex-col gap-y-1 sm:gap-y-3 text-primary">
              <NavLink
                to={routes.dashboard}
                onClick={() => setActiveNav(routes.dashboard)}
                className={`${activeNav == routes.dashboard && "text-normal animate-bounce"}`}
              >
                Dashboard
              </NavLink>
              <NavLink
                to={routes.company_branch}
                onClick={() => setActiveNav(routes.company_branch)}
                className={`${activeNav == routes.company_branch && "text-normal  animate-bounce"}`}
              >
                Branch
              </NavLink>
              <NavLink
                to={routes.customer}
                onClick={() => setActiveNav(routes.customer)}
                className={`${activeNav == routes.customer && "text-normal  animate-bounce"}`}
              >
                Customer
              </NavLink>
              <NavLink
                to={routes.order}
                onClick={() => setActiveNav(routes.order)}
                className={`${activeNav == routes.order && "text-normal animate-bounce"}`}
              >
                Order
              </NavLink>
              <NavLink
                to={routes.employee}
                onClick={() => setActiveNav(routes.employee)}
                className={`${activeNav == routes.employee && "text-normal animate-bounce"}`}
              >
                Employee
              </NavLink>
              <NavLink
                to={routes.invoice}
                onClick={() => setActiveNav(routes.invoice)}
                className={`${activeNav == routes.invoice && "text-normal animate-bounce"}`}
              >
                Invoice
              </NavLink>
              <NavLink
                to={routes.report}
                onClick={() => setActiveNav(routes.report)}
                className={`${activeNav == routes.report && "text-normal animate-bounce"}`}
              >
                Report
              </NavLink>
            </aside>
            <aside className="flex fixed bottom-3  flex-col gap-y-1 sm:gap-y-3 text-primary">
              <NavLink
                to={routes.account}
                onClick={() => setActiveNav(routes.account)}
                className={`${activeNav == routes.account && "text-normal animate-bounce"}`}
              >
                Account
              </NavLink>
              {/* <NavLink to={routes.setting}>Settings</NavLink> */}
              <NavLink to={routes.home}>log out</NavLink>
            </aside>
          </section>
        )}
        <section className="flex flex-col flex-1 p-5">
          <nav className="flex sticky top-4 justify-between px-3 dark:bg-slate-700 bg-slate-50 h-16 place-items-center z-10 align-middle rounded-md border border-sky-400 text-primary">
            <h4
              className="hidden sm:block hover:cursor-pointer"
              onClick={() => setShowSideBar(!showSideBar)}
            >
              <img src="/logo.png" alt="logo" width={100} />
            </h4>
            <button
              className="sm:hidden"
              onClick={() => setShowSideBar(!showSideBar)}
            >
              <svg
                fill={darktheme ? "#0966BD" : "#ECCB10"}
                width="30px"
                height="30px"
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>icn/menu</title>
                <path
                  d="M2 3h12a1 1 0 0 1 0 2H2a1 1 0 1 1 0-2zm0 4h12a1 1 0 0 1 0 2H2a1 1 0 1 1 0-2zm0 4h12a1 1 0 0 1 0 2H2a1 1 0 0 1 0-2z"
                  id="a"
                />
              </svg>
            </button>
            <div className="flex gap-2 mr-2 relative">
              <h3>Name</h3>
              <button
                className="hover:cursor-pointer"
                onClick={() => setShowSubNav(!showSubNav)}
              >
                Profile
              </button>
              {showSubNav && (
                <aside className="absolute w-1/2 flex flex-col top-12 left-10 dark:bg-slate-700 bg-slate-50 rounded-md p-2 border border-sky-400 z-10">
                  <NavLink to="#">Hello</NavLink>
                  <NavLink to="#" className="border-y">
                    Hello
                  </NavLink>
                  <NavLink to="#">Hello</NavLink>
                </aside>
              )}
              <button
                onClick={() => {
                  setDarkTheme(!darktheme);
                }}
              >
                {darktheme ? (
                  <svg
                    width="30px"
                    height="30px"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.589 21.659c-3.873 1.038-8.517-.545-10.98-3.632a1 1 0 0 1 .751-1.623c3.984-.118 6.662-1.485 8.17-4.098 1.51-2.613 1.354-5.616-.535-9.125a1 1 0 0 1 1.03-1.463c3.904.59 7.597 3.82 8.635 7.694 1.43 5.334-1.737 10.818-7.071 12.247z"
                      fill="#0966BD"
                    />
                  </svg>
                ) : (
                  <svg
                    width="30px"
                    height="30px"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.5 17.5L19 19M20 12H22M6.5 6.5L5 5M17.5 6.5L19 5M6.5 17.5L5 19M2 12H4M12 2V4M12 20V22M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z"
                      stroke={!darktheme && "#ECCB10"}
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
          </nav>
          <main className="mt-5 min-h-svh">
            <Outlet context={[darktheme]} />
          </main>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
