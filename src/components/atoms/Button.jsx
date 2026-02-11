export const Button = ({ classname, children, ...props }) => {
  return (
    <button className={`border rounded-md p-3 ${classname}`} {...props}>
      {children}
    </button>
  );
};
