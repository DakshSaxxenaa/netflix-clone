import React, { useRef, useState, useEffect } from "react";
import Header from "./Header";
import { isValidForm } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";

import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BG_IMAGE } from "../utils/constants";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const handleToggle = () => {
    setIsSignIn(!isSignIn);
  };

  const dispatch = useDispatch();
  const email = useRef("");
  const password = useRef("");
  const name = useRef("");
  const [errMsg, setErrMsg] = useState("");

  const handelClick = () => {
    const msg = isValidForm(
      email.current.value,
      password.current.value,
      name.current.value,
      isSignIn
    );
    setErrMsg(msg);
    if (msg) return;
    // proceed with firebase auth

    if (!isSignIn) {
      //signup
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          

          updateProfile(user, {
            displayName: name.current.value,
          })
            .then(() => {
              // Profile updated!

              const { uid, email, displayName } = auth.currentUser;
              dispatch(addUser({ uid, email, displayName }));

              // ...
            })
            .catch((error) => {
              // An error occurred
              // ...
              setErrMsg(errorCode + " " + errorMessage);
            });

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrMsg(errorCode + " " + errorMessage);
          // ..
        });
    } else {
      //signin
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
  ;

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrMsg(errorCode + " " + errorMessage);
        });
    }
  };
  return (
    <div
      className="bg-cover bg-center h-screen bg-repeat-y bg-fixed"
      // style={{
      //   backgroundImage: BG_IMAGE,
      // }}
    >
      <img src={BG_IMAGE} alt="" className=" fixed object-cover w-full h-full"/>
      <Header />
      <div className="pt-[25%]  lg:pt-[10%]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          action=""
          className=" w-[85%] md:w-1/2 lg:w-1/3 fixed  left-1/2 transform -translate-x-1/2 lg:my-0 mx-auto flex flex-col px-10 text-white  backdrop-brightness-35 rounded-lg lg:rounded-xl"
        >
          <p className="font-bold text-xl lg:text-3xl mx-auto my-5 lg:my-10">
            {isSignIn ? "Sign In" : "Sign Up"}
          </p>

          {!isSignIn && (
            <input
              ref={name}
              className="bg-gray-800 lg:py-3 py-2 my-2 lg:text-lg px-5 w-[95%] mx-auto rounded-sm lg:rounded-lg"
              type="text"
              name=""
              id=""
              placeholder="Username"
            />
          )}

          <input
            ref={email}
            className="bg-gray-800 lg:py-3 py-2 my-2 lg:text-lg px-5 w-[95%] mx-auto rounded-sm lg:rounded-lg"
            type="email"
            name=""
            id=""
            placeholder="Email"
          />

          <input
            ref={password}
            className="bg-gray-800 py-2 lg:py-3 my-2 lg:text-lg px-5 w-[95%] mx-auto rounded-sm lg:rounded-lg"
            type="password"
            placeholder="Password"
          />

          <p className="text-red-500 text-lg text-center mb-1 lg:mb-0 lg:mt-3">{errMsg}</p>

          <button
            className="bg-red-600 w-[95%] rounded-lg lg:rounded-lg py-2 mx-auto lg:my-4 lg:text-lg"
            onClick={handelClick} 
          >
            {isSignIn ? "Sign In" : "Sign Up"}
          </button>

          <p
            className="mx-auto  lg:text-lg lg:my-4 my-2 cursor-pointer"
            onClick={handleToggle}
          >
            {isSignIn ? "New to Netflix? Sign up" : "Already a user? Sign In"}
          </p>
        </form>
      </div>
    </div>
    //
  );
};

export default Login;
