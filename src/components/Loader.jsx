import React from "react";

const Loader = ({ loading }) => {
  if (loading) {
    document.body.classList.add("remove-scroll");
  } else {
    document.body.classList.remove("remove-scroll");
  }
  return (
    <>
      {loading && (
        <div className="w-full h-screen overflow-hidden bg-white/90 flex justify-center items-center z-50 absolute top-0 left-0 pointer-events-auto">
          <div className="loader"></div>
        </div>
      )}
    </>
  );
};

export default Loader;
