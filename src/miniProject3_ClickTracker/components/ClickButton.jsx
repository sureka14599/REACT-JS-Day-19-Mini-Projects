import withClickTracker from "../hoc/withClickTracker";
import "../click.css";

function ClickButton({ count, increment }) {
  return (
    <button className="btn" onClick={increment}>
      Clicked {count} times
    </button>
  );
}

export default withClickTracker(ClickButton);
