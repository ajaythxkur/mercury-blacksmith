
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Quantum from "../pages/Quantum.jsx";
import QuantumProfile from "../pages/QuantumProfile.jsx";
import AddOurBot from "../pages/AddOurBot.jsx";
function AppRoutes({ home_data }) {
  const routes = [
    {
      name: "Home",
      path: "/",
      Component: Home,
    },
    {
      name: "AddOurBot",
      path: "/add-bot",
      Component: AddOurBot,
    },
    {
      name: "Quantum",
      path: "/quantum",
      Component: Quantum,
    },
    {
      name: "QuantumProfile",
      path: "/quantum/profile",
      Component: QuantumProfile,
    },
    // {
    //   name: "RarityChecker",
    //   path: "/rarity-checker",
    //   Component: RarityChecker
    // },
    // {
    //   name: "Rafflor",
    //   path: "/rafflor",
    //   Component: Rafflor
    // },
    // {
    //   name: "Raffle",
    //   path: "/raffle",
    //   Component: Raffle
    // },
    // {
    //   name: "WhitelistRafflor",
    //   path: "/wl-raf",
    //   Component: WhitelistRafflor
    // },
    // {
    //   name: "WhitelistRafflorProfile",
    //   path: "/wl-profile",
    //   Component: WhitelistRafflorProfile
    // }
  ];

  const routing = routes.map(({ path, Component }, index) => {
    return (
      <Route
        exact
        key={index}
        path={path}
        element={<Component home_data={home_data} />}
        replace={true}
      />
    );
  });
  return (
    <React.Fragment>
      <Routes>{routing}</Routes>
    </React.Fragment>
  );
}
export default AppRoutes;
