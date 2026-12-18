import { Slider } from "antd";

const SliderBar = ({ duration, setDuration }) => {
  const onChange = (value) => {
    setDuration(value);
  };

  return (
    <div className="w-50 m-10">
      <Slider
        min={1000}
        max={10000}
        step={1000}
        value={duration}
        onChange={onChange}
      />
    </div>
  );
};

export default SliderBar;
