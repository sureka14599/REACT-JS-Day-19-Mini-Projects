import withTheme from "../hoc/withTheme";
import "../theme.css";

function Card({ theme }) {
  return <div className={`card ${theme}`}>Current Theme: {theme}</div>;
}

export default withTheme(Card);
