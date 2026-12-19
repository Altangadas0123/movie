import Link from "next/link";

export const NotFoundView = () => {
  return (
    <div className="w-full flex justify-center px-5 py-20">
      <div className="w-full max-w-lg flex flex-col items-center text-center">
        <p className="font-bold text-8xl text-white mb-6">404</p>
        <h1 className="font-bold text-3xl text-white mb-3">This scene is missing.</h1>
        <p className="text-sm text-[#A1A1A1] mb-6">
          The movie or ticket you’re looking for couldn’t be found.
        </p>
        <Link
          href="/"
          className="w-full h-12 flex items-center justify-center rounded-[10px] bg-[#E5E5E5] font-medium text-sm text-[#171717] hover:bg-[#dededeb4]"
        >
          Back to now showing
        </Link>
      </div>
    </div>
  );
};