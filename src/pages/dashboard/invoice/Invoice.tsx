import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

interface Order {
  orderId: string;
  amountDue: number | string;
  amountPaid: number | string;
  discount: number | string;
  amountPaying?: number | string;
  paidBy: string;
  date: string;
  balance: number | string;
  paymentMethod?: string;
  invoiceNumber: string;
}

const Invoice = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<Order>({
    orderId,
    amountDue: " ",
    amountPaid: " ",
    discount: " ",
    amountPaying: " ",
    paidBy: " ",
    date: new Date().toLocaleDateString(),
    balance: " ",
    paymentMethod: " ",
    invoiceNumber: "INV-1001",
  });
  const invoiceRef = useRef<HTMLDivElement>(null);

  const fetchOrder = () => {
    setOrder({
      orderId: orderId || "ORD-1234",
      amountDue: 500,
      amountPaid: 200,
      discount: 10,
      paidBy: "Cash",
      date: new Date().toLocaleDateString(),
      balance: (
        Number(order.amountDue) -
        Number(order.amountPaid) -
        Number(order.discount)
      )
        .toFixed(2)
        .toString(),
      invoiceNumber: "INV-1001",
    });
  };

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
  });

  const handleSave = () => {
    if (order) {
      localStorage.setItem(
        `invoice-${order.invoiceNumber}`,
        JSON.stringify(order),
      );
      alert("Invoice saved locally!");
    }
  };

  const [showInvoiceForm, setShowInvoiceForm] = useState(false);

  return (
    <div className="p-1">
      <div className="flex mb-5 justify-between items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Invoice</h2>
        <button
          onClick={() => setShowInvoiceForm(!showInvoiceForm)}
          className="btn-primary-sm text-center"
        >
          <b className="text-xl">+</b> invoice
        </button>
      </div>

      {showInvoiceForm && (
        <div className="md:max-w-3xl mx-auto text-primary p-2 sm:p-6 bg-white dark:bg-slate-700 dark:text-slate-300 shadow rounded">
          <h1 className="text-2xl font-bold mb-4">Invoice</h1>

          {/* Order ID Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Order ID</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="flex-1 border rounded px-3 py-2"
                placeholder="Enter Order ID"
              />
              <button
                onClick={fetchOrder}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Fetch
              </button>
            </div>
          </div>

          {/* Invoice Content */}
          {order && (
            <div
              ref={invoiceRef}
              className="space-y-3 print:max-h-fit print:p-5 border print:border-none p-4 rounded"
            >
              <div className="grid sm:place-content-center print:place-content-center print:border-b print:pb-2 gap-2">
                <img
                  src="/loginImage.png"
                  width={100}
                  height={100}
                  className="place-self-center rounded-2xl"
                  alt="company-logo"
                />

                <i className="text-sm">
                  Company Name, Branch Name, Address, Telephone Number
                </i>
              </div>
              <div className="flex flex-col sm:flex-row border-b justify-between">
                <div>
                  <span className="font-semibold">Invoice Number:</span>{" "}
                  {order.invoiceNumber}
                </div>
                <div>
                  <span className="font-semibold">Order ID:</span>{" "}
                  {order.orderId}
                </div>
                <div>
                  <span className="font-semibold">Date:</span> {order.date}
                </div>
              </div>
              <div>
                <div>
                  <span className="font-semibold">Amount To Pay:</span> $
                  {order.amountDue}
                </div>
                <div>
                  <span className="font-semibold">Already Paid:</span> $
                  {order.amountPaid}
                </div>
                <div>
                  <span className="font-semibold">Discount:</span> $
                  {order.discount}
                </div>
                <div>
                  <span className="font-semibold">Payment Method</span>{" "}
                  <select
                    value={order.paymentMethod || "Cash"}
                    onChange={(e) =>
                      setOrder({ ...order, paymentMethod: e.target.value })
                    }
                    className="dark:bg-slate-700 dark:text-slate-300"
                  >
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                <div>
                  <span className="font-semibold">Amount Paying:</span> $
                  <input
                    type="number"
                    value={order.amountPaying}
                    onChange={(e) =>
                      setOrder({
                        ...order,
                        amountPaying: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <span className="font-semibold">Paid By:</span>{" "}
                  <input
                    type="text"
                    value={order.paidBy}
                    onChange={(e) =>
                      setOrder({ ...order, paidBy: e.target.value })
                    }
                  />
                </div>
                <div>
                  <span className="font-semibold">Total Paid:</span> $
                  {Number(order.amountPaid) + Number(order.amountPaying || 0)}
                </div>

                <div>
                  <span className="font-semibold">Balance:</span> $
                  {Number(order.amountDue) -
                    (Number(order.amountPaid) +
                      Number(order.amountPaying || 0)) -
                    Number(order.discount)}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {order && (
            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-4">
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Save Invoice
              </button>
              <button
                onClick={handlePrint}
                className="bg-yellow-600 text-white px-4 py-2 rounded"
              >
                Print
              </button>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-col gap-y-3 sm:flex-row my-5 justify-between sm:items-center shadow-md bg-slate-50 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md">
        <h2 className="text-primary">Invoice List</h2>
        <div className="flex gap-x-2 sm:border-x sm:px-2 text-primary border-sky-400 dark:border-slate-300">
          <select className="w-full outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>method</option>
            <option value="cash">cash</option>
            <option value="debit-card">debit card</option>
          </select>
          <select className="w-full sm:ml-1 outline-none dark:text-slate-300 dark:bg-slate-700">
            <option>discount</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
          </select>
        </div>
        <input
          type="search"
          placeholder="search keyword..."
          className=" dark:bg-slate-900 sm:w-sm lg:w-72 border-x-2 px-2 dark:border-0 rounded-md p-2 shadow-[10] text-[#0966BD]"
        />
      </div>
      <div className="bg-slate-50 h-32 mb-5 dark:bg-slate-700 dark:border dark:border-blue-400 px-3 py-2 rounded-md text-center flex justify-center items-center">
        <h1 className="text-secondary animate-ping transition ease-in-out duration-300">
          ...Empty List..
        </h1>
      </div>
    </div>
  );
};

export default Invoice;
