const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-mainText">
      <div className="flex space-x-3">
        <div className="w-4 h-4 bg-main3 rounded-full animate-bounce"></div>
        <div className="w-4 h-4 bg-main3 rounded-full animate-bounce [animation-delay:-0.2s]"></div>
        <div className="w-4 h-4 bg-main3 rounded-full animate-bounce [animation-delay:-0.4s]"></div>
      </div>
    </div>
  );
};

export default Loader;
