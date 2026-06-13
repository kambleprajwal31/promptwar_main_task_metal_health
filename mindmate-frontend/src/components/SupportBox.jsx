import React from 'react';

const SupportBox = () => {
  const supportPeople = [
    { name: "Parents", icon: "👨‍👩‍👧" },
    { name: "Mentor", icon: "🧑‍🏫" },
    { name: "Teacher", icon: "👩‍🏫" },
    { name: "Trusted Friend", icon: "👫" },
    { name: "Counselor", icon: "👩‍⚕️" },
  ];

  const helplines = [
    { name: "AASRA Helpline", number: "9820466726" },
    { name: "iCall Helpline", number: "9152987821" },
    { name: "Vandrevala Foundation", number: "1860-2662-345" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
        <h2 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2">
          <span aria-hidden="true">🆘</span> Emergency Support
        </h2>
        <div className="space-y-3">
          {helplines.map((helpline, index) => (
            <a
              key={index}
              href={`tel:${helpline.number}`}
              className="block bg-white p-4 rounded-xl border border-red-200 hover:shadow-md transition-all duration-200"
            >
              <p className="font-semibold text-gray-800">{helpline.name}</p>
              <p className="text-red-700 font-bold text-2xl">{helpline.number}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200">
        <h2 className="text-xl font-bold text-purple-700 mb-4">
          Your Support System
        </h2>
        <p className="text-gray-700 mb-4">Talking to someone you trust helps a lot!</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {supportPeople.map((person, index) => (
            <div key={index} className="bg-white p-4 rounded-xl border border-purple-200 text-center">
              <span className="text-4xl">{person.icon}</span>
              <p className="font-semibold text-gray-800 mt-2">{person.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
        <h2 className="text-2xl font-bold text-green-700 text-center">
          Your life is worth far more than any exam. 💚
        </h2>
      </div>
    </div>
  );
};

export default SupportBox;
