
export default function Button1() {
  const handleClick = () => {
     alert("Button 1 clicked");
  };

  return (
    <button onClick={handleClick}>Click Me</button>
  )
}