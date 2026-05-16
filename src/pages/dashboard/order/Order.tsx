import { useOutletContext } from "react-router-dom";
import Card from "../../../components/Card";
import { useState } from "react";
import ImageUpload from "../../../components/ImageUpload";
import CartItem from "../../../components/CartItem";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const Order = () => {
  const [darktheme] = useDarkTheme();
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="p-1">
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 my-5">
        <Card darktheme={darktheme} title={"12"} subtitle={"Order"} />
        <Card darktheme={darktheme} title={"4"} subtitle={"Pending"} />
        <Card darktheme={darktheme} title={"5"} subtitle={"In-production"} />
        <Card darktheme={darktheme} title={"3"} subtitle={"Delivered"} />
      </div>
      <div className="flex justify-between items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Order</h2>
        <button
          onClick={() => setShowOrderForm(!showOrderForm)}
          className="btn-primary-sm text-center"
        >
          <b className="text-xl">+</b> order
        </button>
      </div>
      {showOrderForm && (
        <div className="my-5 bg-slate-50 dark:bg-slate-700 dark:border dark:border-slate-400 px-3 py-2 rounded-md">
          <form>
            <h2 className="text-xl text-primary  border-b pb-2">Order Form</h2>
            <div>
              <div className="flex mt-5 flex-col sm:flex-row justify-between gap-2">
                <h2 className="text-xl text-primary">Customer Detail</h2>
                <input
                  type="search"
                  placeholder="search customer phone/contact..."
                  className=" dark:bg-slate-900 sm:w-sm lg:w-72 border-x-2 px-2 dark:border-0 rounded-md p-2 shadow-[10] text-[#0966BD]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 my-3">
                <div className="form-field">
                  <label htmlFor="fullname" className="form-label">
                    Customer ID*
                  </label>
                  <input
                    type="text"
                    required
                    id="fullname"
                    value="123-45-11123-4566"
                    placeholder="Type full name here"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="fullname" className="form-label">
                    Customer Name*
                  </label>
                  <input
                    type="text"
                    required
                    id="fullname"
                    value="John Morison"
                    placeholder="Type full name here"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="fullname" className="form-label">
                    Customer Phone*
                  </label>
                  <input
                    type="text"
                    required
                    id="fullname"
                    value="020 034 3456"
                    placeholder="Type full name here"
                  />
                </div>
              </div>
            </div>
            <div className="my-5 py-5 border-y border-sky-300 dark:border-slate-400">
              <h1 className="text-xl text-primary">Dress Detail</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 gap-2 sm:gap-4 my-3">
                <div className="form-field">
                  <label htmlFor="gender" className="form-label">
                    Dress Type*
                  </label>
                  <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
                    <option value=" ">Select Dress</option>
                    <option value=" ">T-shirt</option>
                    <option value=" ">Kaba and Slit</option>
                    <option value=" ">Kaftan</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="quantity" className="form-label">
                    Quantity*
                  </label>
                  <input
                    type="number"
                    required
                    id="quantity"
                    min={1}
                    placeholder="1"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="submission-date" className="form-label">
                    Submission Date*
                  </label>
                  <input
                    type="date"
                    defaultValue={Date.now()}
                    required
                    id="submission-date"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="collection-date" className="form-label">
                    Collection Date*
                  </label>
                  <input
                    type="date"
                    defaultValue={Date.now() + 1}
                    required
                    id="collection-date"
                  />
                </div>
              </div>
            </div>
            <div>
              <h1 className="text-xl text-primary">Style & Fabric Detail</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-2 sm:gap-4 my-3">
                <ImageUpload id="fabric-upload" label="Fabric Image" />
                <ImageUpload id="style-upload" label="Style Image" />
                <textarea
                  placeholder="Additional notes about style or fabric..."
                  className="w-full h-32 sm:h-36  md:h-42 border-2 outline-none border-dashed border-gray-300  p-2 rounded-md hover:border-blue-500 transition-colors dark:bg-slate-700 dark:text-slate-300"
                />
              </div>
            </div>
            <div className="flex place-content-center py-3 gap-5  dark:border-t dark:border-slate-300">
              <button className="btn-primary-sm">
                <b>+</b> cart{" "}
              </button>
              <button className="btn-secondary-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className=" my-5 shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <div className="flex justify-between border-b pb-2 border-sky-400 dark:border-slate-300 mb-3">
          <h2 className="text-xl text-primary ">Cart List</h2>
          <button
            className=" btn-primary-sm"
            onClick={() => setShowCart(!showCart)}
          >
            {showCart ? "Hide Cart" : "Show Cart"}
          </button>
        </div>
        {showCart && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-2">
              <CartItem
                customerName="John Doe"
                dressType="T-shirt"
                amount={29.99}
              />
              <CartItem
                customerName="Jane Smith"
                dressType="Kaba and Slit"
                amount={49.99}
              />
              <CartItem
                customerName="Bob Johnson"
                dressType="Kaftan"
                amount={59.99}
              />
              <CartItem
                customerName="Alice Williams"
                dressType="T-shirt"
                amount={29.99}
              />
            </div>
            <div className="my-5 py-5 border-y border-sky-300 dark:border-slate-400">
              <h2 className="text-primary mb-5">Order Payment</h2>
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="form-field">
                  <label htmlFor="payment-method" className="form-label">
                    Payment Method*
                  </label>
                  <select
                    id="payment-method"
                    className="form-input w-full outline-none md:text-center dark:text-slate-300 dark:bg-slate-700"
                  >
                    <option value=" ">Select Payment Method</option>
                    <option value="cash">Cash</option>
                    <option value="credit-card">Credit Card</option>
                    <option value="paypal">Mobile Money</option>
                    <option value="bank-transfer">Bank Transfer</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="payment-amount" className="form-label">
                    Amount To Pay*
                  </label>
                  <input
                    type="number"
                    id="payment-amount"
                    placeholder="Amount To Be Paid"
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="payment-amount" className="form-label">
                    Amount Paid*
                  </label>
                  <input
                    type="number"
                    id="payment-amount"
                    placeholder="Amount Paid"
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="payment-amount" className="form-label">
                    Discount*
                  </label>
                  <input
                    type="number"
                    id="payment-amount"
                    placeholder="Discount amount"
                    className="form-input"
                  />
                </div>
                <h3
                  className={
                    darktheme
                      ? "glass-bg text-[#0966BD]"
                      : "shadow p-1 rounded-md text-[#ECCB10]"
                  }
                >
                  Balance Amount:<b className="text-2xl"> $40</b>
                </h3>
              </div>
            </div>
            <button
              onClick={() => setShowCart(false)}
              className="bg-[#ECCB10] hover:bg-amber-400 text-[#0966BD] dark:bg-[#0966BD] dark:text-slate-300  place-content-center flex place-self-center my-5 cursor-pointer hover:uppercase dark:hover:bg-blue-600 rounded-md py-2 px-5 w-full "
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-y-3 sm:flex-row my-5 justify-between sm:items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Order List</h2>
        <div className="flex gap-x-2 sm:border-x sm:px-2 text-primary border-sky-400 dark:border-slate-300">
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>Dress Type</option>
            <option value="kaba">Kaba</option>
            <option value="shirt">Shirt</option>
            <option value="kaftan">Kaftan</option>
            <option value="Dress">Dress</option>
          </select>
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>Payment</option>
            <option value="cash">Cash</option>
            <option value="credit-card">Credit Card</option>
            <option value="paypal">Mobile Money</option>
            <option value="bank-transfer">Bank Transfer</option>
          </select>
          <select className="w-full sm:ml-1 outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>Status</option>
            <option value="pending">Pending</option>
            <option value="in-production">In-production</option>
            <option value="completed">Completed</option>
            <option value="delivered">Delivered</option>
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

export default Order;
