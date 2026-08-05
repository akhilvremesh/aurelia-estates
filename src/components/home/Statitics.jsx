import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import stats from "../../data/stats";

function AnimatedValue({ end, suffix, inView }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      setValue(0);
      return;
    }

    let frameId = null;
    const startTime = performance.now();
    const duration = 2200;

    const updateValue = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(updateValue);
      }
    };

    frameId = requestAnimationFrame(updateValue);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [end, inView]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

function Statistics() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="bg-black text-white py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-400 text-sm">
            Our Success
          </p>

          <h2 className="text-5xl font-light mt-4">
            Trusted Around the World
          </h2>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Our commitment to excellence has helped thousands of families
            and investors discover exceptional properties.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item) => (
            <div
              key={item.id}
              className="text-center"
            >
              <h3 className="text-5xl font-bold text-yellow-400">
                <AnimatedValue
                  end={item.number}
                  suffix={item.suffix}
                  inView={inView}
                />
              </h3>

              <p className="mt-4 text-gray-300 text-lg">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Statistics;