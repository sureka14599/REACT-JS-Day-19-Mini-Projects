const withTheme = (WrappedComponent) => {
  return function ThemeHOC() {
    const theme = "dark"; 

    return <WrappedComponent theme={theme} />;
  };
};

export default withTheme;
