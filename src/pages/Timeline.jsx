import React from "react";
import PageHeader from "../components/PageHeader";
import TimelineSection from "../sections/TimelineSection";

const Timeline = () => {
  return (
    <>
      <PageHeader
        title="Program Work Timeline"
        description="Telusuri perjalanan setiap divisi dalam kepengurusan HIMASI periode 2026/2027."
        bgImage="/images/bg.webp"
        parentPage="Home"
      />
      <TimelineSection />
    </>
  );
};

export default Timeline;
