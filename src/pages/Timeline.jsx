import React from "react";
import PageHeader from "../components/PageHeader";
import TimelineSection from "../sections/TimelineSection";

const Timeline = () => {
  return (
    <>
      <PageHeader
        title="Program Work Timeline"
        description="Explore the journey of every division throughout the HIMASI 2026/2027 organizational period."
        bgImage="/images/bg.webp"
        parentPage="Home"
      />
      <TimelineSection />
    </>
  );
};

export default Timeline;
