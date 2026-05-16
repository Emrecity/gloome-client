import { useParams } from "react-router-dom";

const DynamicOrder = () => {
  const { orderId } = useParams();
  return (
    <div>
      DynamicOrder number {orderId}
      <pre></pre>
    </div>
  );
};

export default DynamicOrder;
