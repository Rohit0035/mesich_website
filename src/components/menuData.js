// components/menuData.js
"use client";

const menuData = [
  {
    name: "Home",
    path: "/home",
  },
  {
    name: "About us",
    path: "/",
  },
  {
    name: " Our Team",
    path: "/",
  },



  {
    name: "Services",
    path: "/home-interiors",
    submenu: [
      {
        title: "",
        items: [
          {
            label: "E tender Soloution ",
            path: "/",
          },
          {
            label: "Gem Help ",
            path: "/",
          },
          {
            label: "Hospitality & Tourism  ",
            path: "/",
          },
          {
            label: "Pariwahan services ",
            path: "/",
          },
        ],
      },
    ],
  },
  {
    name: "Contact us",
    path: "/",
  },
  {
    name: "Registered office",
    path: "/",
  },

];

export default menuData;


