type TestComponentProps = {
  /**
   * An array of string that will forms the select options
   */
  options: Array<string>;
};

const TestComponent = ({ options }: TestComponentProps) => {
  console.log(options);
  return (
    <div>
      <h2> Hello </h2>
    </div>
  );
};

export default TestComponent;
