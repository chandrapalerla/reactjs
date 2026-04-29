import Item from "./Item";

const ItemList = ({ items }) => {
  
  // Fallback
  if (!items || items.length === 0) {
    return <h3>No items to display.</h3>;
  }

  return (
    <div>
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          isEven={item.id % 2 === 0}
        />
      ))}
    </div>
  );
};

export default ItemList;