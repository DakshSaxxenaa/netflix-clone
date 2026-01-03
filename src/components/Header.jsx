import React, { useState } from "react";
import Menu from "./Menu";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { auth } from "../utils/firebase";
import { useSelector, useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { removeUser, addUser } from "../utils/userSlice";
import { toggleMenu } from "../utils/menuSlice";
import { LOGO } from "../utils/constants";

import HamIcon from "../assets/hamberBurger.png";

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const isMenuOpen = useSelector((store) => store.menu.isMenuOpen);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user.uid;
        dispatch(addUser({ uid, email, displayName }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="absolute flex justify-between lg:px-16 px-5 items-center bg-linear-to-b from-black/80 w-full z-99 h-20 flex-col lg:flex-row  ">
      <div className="flex items-center justify-between w-full">
        <img src={LOGO} alt="" className="sm:w-60 h-20 sm:h-25 " />
        <img
          src={HamIcon}
          alt="Menu"
          className="lg:hidden w-5 h-5 md:w-8 md:h-8 invert-100 "
          onClick={() => dispatch(toggleMenu())}
        />
      </div>

      {user && (
        <>
          <div className="hidden lg:flex lg:items-center w-full justify-between lg:justify-end text-sm lg:text-lg ">
            <Menu />
          </div>

          {isMenuOpen && (
            <div className="lg:hidden text-white bg-gray-950 py-2 rounded-md w-30 absolute sm:right-20 top-2 sm:top-5 flex flex-col items-center">
              <Menu />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Header;
