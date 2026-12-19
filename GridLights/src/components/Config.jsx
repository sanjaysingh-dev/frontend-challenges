import { Slider, Card } from "antd";

const Config = ({ size, setSize, delay, setDelay }) => {
  return (
    <Card title="Config" size="small">
      <div className="w-50">
        <span>Grid Size</span>
        <Slider
          size="small"
          min={3}
          max={5}
          step={1}
          value={size}
          onChange={(value) => setSize(value)}
        />
      </div>

      <div className="w-50">
        <span>Delay</span>
        <Slider
          min={250}
          max={1000}
          step={100}
          value={delay}
          onChange={(value) => setDelay(value)}
        />
      </div>
    </Card>
  );
};

export default Config;
