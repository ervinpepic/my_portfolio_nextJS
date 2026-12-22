const Loading = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-gh-bg">
      <div
        className="h-16 w-16 animate-spin rounded-full border-8 border-dashed border-gh-text"
      ></div>
    </div>
  );
};

export default Loading;
