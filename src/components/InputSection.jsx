export default function InputSection({
    data,
    setData,

}) {
  

  const handleChange = (key, value) => {
    setData({
      ...data,
      [key]: Number(value),
    })
  }

  return (
    <section
      id="input"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        py-20
      "
    >

      <div className="
        glass
        rounded-3xl
        p-10
        w-full
        max-w-4xl
      ">

        <h2 className="
          text-5xl
          font-black
          mb-10
          text-center
        ">
          Your Daily Habits
        </h2>

        <div className="space-y-10">

          <Slider
            label="Age"
            value={data.age}
            min={10}
            max={80}
            onChange={(value) => handleChange('age', value)}
          />

          <Slider
            label="Screen Time (hrs)"
            value={data.screenTime}
            min={0}
            max={18}
            onChange={(value) => handleChange('screenTime', value)}
          />

          <Slider
            label="Sleep (hrs)"
            value={data.sleep}
            min={0}
            max={14}
            onChange={(value) => handleChange('sleep', value)}
          />

          <Slider
            label="Study (hrs)"
            value={data.study}
            min={0}
            max={12}
            onChange={(value) => handleChange('study', value)}
          />

          <Slider
            label="Gaming (hrs)"
            value={data.gaming}
            min={0}
            max={12}
            onChange={(value) => handleChange('gaming', value)}
          />

          <Slider
            label="Music (hrs)"
            value={data.music}
            min={0}
            max={12}
            onChange={(value) => handleChange('music', value)}
          />

        </div>

      </div>

    </section>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}) {
  return (
    <div>

      <div className="
        flex
        justify-between
        mb-3
      ">
        <label className="text-lg font-medium">
          {label}
        </label>

        <span className="
          text-purple-400
          font-bold
          text-lg
        ">
          {value}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          accent-purple-500
          cursor-pointer
        "
      />

    </div>
  )
}   