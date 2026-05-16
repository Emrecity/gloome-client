type CartItemProps = {
  customerName: string;
  dressType: string;
  amount: number;
  img?: File | string; // optional image file or URL
};

const CartItem = ({ customerName, dressType, amount, img }: CartItemProps) => {
  return (
    <div className=" p-3 shadow-md rounded-md flex flex-col gap-2 ">
      <button className="bg-amber-400 dark:bg-slate-500 hover:scale-115 cursor-pointer text-slate-300 dark:text-sky-500 place-self-center rounded-full px-3 py-1">
        X
      </button>
      <img
        className="shadow h-32 sm:min-h-46 rounded-md"
        src={
          img instanceof File
            ? URL.createObjectURL(img)
            : img || "https://www.sourcesplash.com/i/random?q=clothing"
        }
        alt="style-image"
      />
      <div className="flex flex-col sm:items-center">
        <h2 className="text-primary">{customerName}</h2>
        <h2 className="text-primary">{dressType}</h2>
        <h2 className="text-secondary">${amount.toFixed(2)}</h2>
      </div>
    </div>
  );
};

export default CartItem;
