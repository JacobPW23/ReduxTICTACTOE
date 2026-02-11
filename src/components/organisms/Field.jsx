export const Field = (props) => {
  return (
    <div onClick={props.clickHandler}>
      {props.figure !== -1 ? (
        props.figure === 0 ? (
          <Circle />
        ) : (
          <Cross />
        )
      ) : (
        <Ready />
      )}
    </div>
  );
};

const Ready = () => {
  return <div className="field bg-gray-200" />;
};
const Circle = () => {
  return (
    <div className="flex justify-center items-center field field-circle-bg ">
      <div className="field-circle-fg"></div>
    </div>
  );
};
const Cross = () => {
  return (
    <div className="relative field field-cross-bg flex items-center justify-center">
      <div className="absolute h-1 w-full bg-black rotate-45" />
      <div className="absolute h-1 w-full bg-black rotate-135" />
    </div>
  );
};
