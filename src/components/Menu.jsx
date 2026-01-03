import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { langSupported } from "../utils/langSupported";
import { setSelectedLang } from "../utils/langConfigSlice";
import { removeSearchedMovies, setShowGptSearch } from "../utils/gptSlice";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { removeUser, addUser } from "../utils/userSlice";

const Menu = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  let showGptSearch = useSelector((store) => store.gpt.showGptSearch);

  const handleLanguageChange = (e) => {
    dispatch(setSelectedLang(e.target.value));
  };

  const handleGptSearch = () => {
    dispatch(setShowGptSearch());
    dispatch(removeSearchedMovies());
  };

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

  const handleLogout = () => {
    console.log("clicked")
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        navigate("/");
      })
      .catch((error) => {
        // An error happened.
        navigate("/error");
      });
  };

  return (
    <>
      {showGptSearch && (
        <select
          className="bg-gray-700 text-white text-sm py-2  rounded-lg mx-2"
          onChange={(e) => {
            handleLanguageChange(e);
          }}
        >
          {langSupported.map((lang) => (
            <option key={lang.identifier} value={lang.identifier}>
              {lang.name}
            </option>
          ))}
        </select>
      )}
      <button
        className="mx-4 my-2 text-white cursor-pointer"
        onClick={() => {
          handleGptSearch();
        }}
      >
        {showGptSearch ? "Go back" : "GPT Search"}
      </button>
      <button
        onClick={handleLogout}
        className="lg:ml-2 cursor-pointer text-white"
      >
        Sign Out
      </button>
    </>
  );
};

export default Menu;
