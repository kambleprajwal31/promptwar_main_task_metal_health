import React from 'react';

const habitAlternatives = [
  {
    habit: "Harmful high-dopamine digital habit",
    why: "Instant stress escape and dopamine rush",
    impact: "Brain fog, guilt, time loss, reduced focus",
    alternative: "Physical exercise for 30 minutes: gym, running, walking, or sport",
    icon: "🏃"
  },
  {
    habit: "Eating heavy street food",
    why: "Comfort food during emotional stress",
    impact: "Laziness, indigestion, illness risk, poor exam-day energy",
    alternative: "Nuts, fruits, smoothies, dark chocolate, or home-cooked snacks",
    icon: "🍎"
  },
  {
    habit: "Social media bingeing",
    why: "Entertainment, escape, comparison, distraction",
    impact: "Attention span loss, toxic peer comparison, wasted study time",
    alternative: "Audio walk, music playlist, podcast, or walk outdoors",
    icon: "🎵"
  }
];

const HabitAlternativeCard = () => {
  return (
    <div className="space-y-4">
      {habitAlternatives.map((item, index) => (
        <div key={index} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-start gap-4">
            <span className="text-4xl">{item.icon}</span>
            <div className="flex-1">
              <p className="text-red-600 line-through text-sm mb-1">
                ❌ Instead of: {item.habit}
              </p>
              <p className="text-gray-500 text-xs mb-1">
                Why? {item.why}
              </p>
              <p className="text-orange-600 text-xs mb-2">
                Impact: {item.impact}
              </p>
              <p className="text-green-700 font-bold">
                ✅ Try: {item.alternative}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HabitAlternativeCard;
