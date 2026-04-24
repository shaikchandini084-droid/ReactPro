// Greeting.js
export default function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <h3>My age is {age}</h3>
    </div>
  );
}