import { Search, Wrench, Rocket, LineChart } from "lucide-react";

export default function HowItWorks() {
  const weeks = [
    {
      week: "Week 1",
      icon: Search,
      title: "Analysis",
      subtitle: "Free Revenue Audit",
      tasks: [
        "Identify all revenue leaks",
        "Map current patient journeys",
        "Find hidden opportunities",
        "Benchmark against top performers",
      ],
    },
    {
      week: "Week 2",
      icon: Wrench,
      title: "Build",
      subtitle: "Foundation + Automation",
      tasks: [
        "Unify patient data sources",
        "Set up 10 AI agents",
        "Configure custom workflows",
        "Integrate with existing PMS",
      ],
    },
    {
      week: "Week 3",
      icon: Rocket,
      title: "Deploy",
      subtitle: "Go Live",
      tasks: [
        "Launch AI agents in production",
        "Monitor real-time performance",
        "Handle edge cases",
        "Train staff on dashboard",
      ],
    },
    {
      week: "Week 4+",
      icon: LineChart,
      title: "Optimize",
      subtitle: "Continuous Improvement",
      tasks: [
        "Analyze results weekly",
        "Refine workflows based on data",
        "Scale what's working",
        "Monthly strategy sessions",
      ],
    },
  ];

  return (
    <section id="how-it-works" className="py-5 lg:py-20 bg-black w-full box-border overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
        {/* Section Header */}
        <div className="text-center mb-6 lg:mb-16">
          <span className="text-[#FCA311] text-[6px] lg:text-sm font-semibold uppercase tracking-wider">
            The Process
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white mt-1 lg:mt-4 mb-2 lg:mb-6">
            From Chaos to Clarity in 30 Days
          </h2>
          <p className="text-[6px] sm:text-xs md:text-base lg:text-xl text-gray-300 max-w-6xl mx-auto">
            A proven framework that transforms your practice systematically. No guesswork, no long implementations.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FCA311] via-[#FCA311] to-[#FCA311] opacity-20"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 lg:gap-8 relative">
            {weeks.map((item, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-black border-2 md:border-4 border-[#FCA311] rounded-full items-center justify-center z-10">
                  <item.icon className="text-[#FCA311] w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7" />
                </div>

                {/* Card */}
                <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-lg lg:rounded-xl p-2 md:p-4 lg:p-6 mt-4 md:mt-16 hover:border-[#FCA311]/50 transition-all">
                  {/* Mobile Icon */}
                  <div className="md:hidden w-6 h-6 lg:w-12 lg:h-12 bg-[#FCA311]/10 rounded-md lg:rounded-lg flex items-center justify-center mb-2 lg:mb-4">
                    <item.icon className="text-[#FCA311] w-3 h-3 lg:w-6 lg:h-6" />
                  </div>

                  {/* Week Label */}
                  <div className="text-[#FCA311] text-[9px] md:text-xs lg:text-sm font-bold mb-0.5 lg:mb-2">
                    {item.week}
                  </div>

                  {/* Title */}
                  <h3 className="text-xs md:text-xl lg:text-2xl font-bold text-white mb-0.5 lg:mb-1">
                    {item.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-gray-400 text-[9px] md:text-xs lg:text-sm mb-2 lg:mb-4">{item.subtitle}</p>

                  {/* Tasks */}
                  <ul className="space-y-1 lg:space-y-2">
                    {item.tasks.map((task, taskIndex) => (
                      <li
                        key={taskIndex}
                        className="flex items-start space-x-1 lg:space-x-2 text-gray-500 text-[9px] md:text-[10px] lg:text-sm"
                      >
                        <span className="text-[#FCA311] mt-0.5 lg:mt-1">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-6 lg:mt-16">
          <p className="text-gray-400 mb-2 lg:mb-6 text-[11px] lg:text-base">
            Most practices see measurable results within the first 2 weeks
          </p>

          <a
            href="#pricing"
            className="inline-flex items-center bg-[#FCA311] text-black px-3 py-1.5 lg:px-8 lg:py-4 rounded-lg font-bold text-[11px] lg:text-base hover:bg-[#FCA311]/90 transition-all hover:scale-105"
          >
            Start Your 30-Day Transformation
          </a>
        </div>
      </div>
    </section>
  );
}
