import React from "react";
import Timeline from "../components/Timeline";
import { experiences } from "../constants";

const Experience = () => {
  return (
    <section id="experience">
      <Timeline data={experiences} />
    </section>
  );
};

export default Experience;
