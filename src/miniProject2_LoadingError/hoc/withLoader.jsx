const withLoader = (WrappedComponent) => {
  return function LoaderHOC({ loading, error, ...props }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p className="error">Error fetching data</p>;

    return <WrappedComponent {...props} />;
  };
};

export default withLoader;
