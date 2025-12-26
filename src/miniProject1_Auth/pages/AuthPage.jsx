import withAuth from "../hoc/withAuth";
import "../auth.css";

function AuthPage() {
  return <div className="box">Welcome! Authenticated User</div>;
}

export default withAuth(AuthPage);
