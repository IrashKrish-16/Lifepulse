import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

export default function Dashboard({ data }) {

  const chartData = [
    {
      name: 'Sleep',
      value: data.sleep,
    },
    {
      name: 'Screen',
      value: data.screenTime,
    },
    {
      name: 'Study',
      value: data.study,
    },
    {
      name: 'Gaming',
      value: data.gaming,
    },
    {
      name: 'Music',
      value: data.music,
    },
  ]

  const COLORS = [
    '#8b5cf6',
    '#06b6d4',
    '#22c55e',
    '#ef4444',
    '#ec4899',
  ]

  return (
    <section
      id="insights"
      className="
        min-h-screen
        px-6
        py-24
      "
    >

      <div className="
        max-w-7xl
        mx-auto
      ">

        <h2 className="
          text-6xl
          font-black
          text-center
          mb-20
        ">
          Activity Breakdown
        </h2>

        <div className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
        ">

          {/* Pie Chart */}
          <div className="
            glass
            rounded-3xl
            p-10
            h-[500px]
          ">

            <h3 className="
              text-3xl
              font-bold
              mb-8
            ">
              Daily Time Usage
            </h3>

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={chartData}
                  dataKey="value"
                  outerRadius={150}
                  innerRadius={80}
                  paddingAngle={4}
                >

                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

          {/* Stats Cards */}
          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-6
          ">

            {chartData.map((item, index) => (

              <div
                key={index}
                className="
                  glass
                  rounded-3xl
                  p-8
                  flex
                  flex-col
                  justify-center
                  min-h-[200px]
                "
              >

                <p className="
                  text-slate-400
                  mb-3
                ">
                  {item.name}
                </p>

                <h1
                  className="
                    text-5xl
                    font-black
                  "
                  style={{
                    color: COLORS[index],
                  }}
                >
                  {item.value}h
                </h1>

                <p className="
                  mt-3
                  text-lg
                ">
                  per day
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  )
}