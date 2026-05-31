import { useOutletContext } from "react-router-dom";
import Card from "../../../components/Card";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const Report = () => {
  const [darktheme] = useDarkTheme();
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 my-5">
        <Card darktheme={darktheme} title={"3"} subtitle={"Revenue"} />
        <Card darktheme={darktheme} title={"1"} subtitle={"Expense"} />
        <Card darktheme={darktheme} title={"2"} subtitle={"Gross Profit"} />
        <Card darktheme={darktheme} title={"1"} subtitle={"Net Profit"} />
      </div>
    </div>
  );
};

export default Report;
