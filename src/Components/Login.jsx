import React from "react";

const Login = () => {
  return (
    <div className="overflow-hidden flex flex-col text-center h-screen">
      <div className="relative min-h-screen flex justify-center items-center flex-col px-20 pt-16">
        {/* Container for the login content */}
        <div className="flex flex-col justify-center items-center mt-0 text-center mx-auto w-full max-w-[480px] opacity-100">
          <img
            className="mb-10 max-w-full h-auto block"
            src="src/assets/cta-logo-one.svg"
            alt="Disney+ Logo One"
          />
          <button className="font-bold bg-blue-500 text-white w-full border-1 border-transparent rounded h-12 hover:bg-blue-200">
            GET IT ALL THERE
          </button>
          <p className="mt-6 text-sm text-gray-600">
            Get Premier Access to Raya and the Last Dragon for an additional fee
            with a Disney+ subscription. As of 12/26/25, the price of Disney+
            and The Disney Bundle will increase by $5.
          </p>
          <img
            className="mb-10 max-w-full h-auto block mt-6"
            src="src/assets/cta-logo-two.png"
            alt="Disney+ Logo Two"
          />
        </div>
        <img
          className="h-screen w-screen bg-top bg-cover bg-no-repeat absolute top-0 right-0 left-0 z-[-1]"
          src="src/assets/login-background.jpg"
          alt="Login Background"
        />
      </div>
    </div>
  );
};

export default Login;
