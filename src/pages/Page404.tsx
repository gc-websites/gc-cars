const Page404 = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-mainText px-4 text-center">
      <h1 className="text-8xl font-bold text-main">404</h1>
      <p className="mt-4 text-2xl text-white">
        Unfortunately, the page was not found.
      </p>
      <a
        href="/"
        className="mt-6 px-6 py-3 bg-brandGray text-white rounded-md transition-colors"
      >
        Go Home
      </a>
    </div>
  );
};

export default Page404;
