const Hello = (props) => {
  console.log(props);
  return (
    <div>
      <p>
        Hello {props.name}! You are {props.age} years old.
      </p>
    </div>
  );
};

const App = () => {
  const now = new Date();
  const a = 10;
  const b = 20;
  const name = "Peter";
  const age = 10;
  const friends = ["Peter", "Maya"];

  console.log(now, a + b);
  return (
    <div>
      <p>{friends}</p>
      <h1>Greetings</h1>
      <Hello name="George" age={26 + 10} />
      <Hello name={name} age={age} />

      <p>hello world, it is now {now.toString()}</p>
      <p>
        {a} plus {b} is {a + b}
      </p>
    </div>
  );
};

export default App;
