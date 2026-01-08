function ListGroup() {
  const items = ['new delhi', 'mumbai', 'bangalore', 'chennai'];

  const getMessage = () => {
    return items.length === 0 ? <p>No items found</p> : null;
  };

  return (
    <>
      <h1>Ishan</h1>
      {getMessage()}
      <ul className="list-group">
        {items.map((item) => (
          <li
            className="list-group-item"
            key={item}
            onClick={() => console.log(item + ' clicked')}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;