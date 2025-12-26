import AuthPage from "./miniProject1_Auth/pages/AuthPage";
import UserList from "./miniProject2_LoadingError/components/UserList";
import ClickButton from "./miniProject3_ClickTracker/components/ClickButton";
import Card from "./miniProject4_Theme/components/Card";

function App() {
  return (
    <div className="container">
      <h1>HOC Mini Projects</h1>

      <h2>Mini Project 1: Authentication Protected Page</h2>
      <AuthPage />

      <h2>Mini Project 2: Loading & Error Handler</h2>
      <UserList />

      <h2>Mini Project 3: Click Tracker</h2>
      <ClickButton />

      <h2>Mini Project 4: Themed Components</h2>
      <Card />
    </div>
  );
}

export default App;
