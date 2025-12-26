const withAuth = (WrappedComponent) => {
  return function AuthHOC() {
    const isAuthenticated = false;

    if (!isAuthenticated) {
      return <p className="denied">Access Denied</p>;
    }

    return <WrappedComponent />;
  };
};

export default withAuth;
