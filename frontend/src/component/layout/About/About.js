import React from "react";
import "./aboutSection.css";
import { Typography } from "@material-ui/core";

const About = () => {
  return (
    <div className="aboutSectionContainer">
      <Typography component="h1">About Us</Typography>
      <div>
        <div>
          <Typography>ECOMMERCE</Typography>
          <span>This is an Ecommerce wesbite. Made by using MERN Stack.</span>
        </div>
      </div>
    </div>
  );
};

export default About;
