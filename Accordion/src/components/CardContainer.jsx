import React, { useState } from "react";
import Card from "./Card";

const CardContainer = ({ data }) => {
  return (
    <div className="flex gap-3 flex-col m-20">
      {data.map((obj, index) => {
        return <Card key={index} obj={obj} />;
      })}
    </div>
  );
};

export default CardContainer;
