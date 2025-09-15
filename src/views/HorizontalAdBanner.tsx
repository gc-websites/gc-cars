const HorizontalAdBanner = ({ image, url }) => {
  return (
    <section className="border border-main2/10 bg-[linear-gradient(257deg,rgba(255,255,255,0.12)_10.83%,rgba(255,255,255,0)_49.34%,rgba(255,255,255,0.10)_96.8%)] p-4">
      <div className="container">
        <a href={url} target="_blank" rel="noreferrer">
          <img
            src={image}
            alt="advertisement"
            className="w-full max-h-36 border-main2/10 border-[1px] object-cover"
          />
        </a>
      </div>
    </section>
  );
};

export default HorizontalAdBanner;
