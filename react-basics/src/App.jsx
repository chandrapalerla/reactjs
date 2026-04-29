import ItemList from "./components/ItemList";
import { mockItems } from "./data/mockItems";
import "./module1/styles.css";

const App = () => {
  return (
    <div>
      <h1>Item List</h1>
      <ItemList items={mockItems} />
    </div>
  );
};

export default App;