//Nav
function Nav({ data, onChangeMode, currentId }) {
  return (
    <nav>
      <ul>
        {data.map((item) => {
          return (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === currentId ? 'active' : ''}
                href=""
                onClick={(e) => {
                  onChangeMode(item.id);
                }}
              >
                {item.title}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Nav;
