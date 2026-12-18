import { Progress } from "antd";

const ProgressBar = ({ strength }) => {
  const progressConfig = {
    Weak: { percent: 25, status: "exception" },
    Medium: { percent: 75, status: "active" },
    Strong: { percent: 100, status: "success" },
  };

  return (
    <div className=" w-50">
      <Progress size="small" {...progressConfig[strength]} />
    </div>
  );
};

export default ProgressBar;
