
window.INDICATOR_NAMES = {
  C: "Conciseness",
  D: "Directness",
  P: "Politeness",
  CL: "Clearness",
};

window.scenarios = [
  {
    id: 1,
    prompt:
      "You forgot the room number for your next class and want to ask a classmate quickly.",
    options: [
      {
        id: "A",
        text: "Hey, do you know the room number for our next class?",
        indicators: ["C", "D", "CL"],
      },
      {
        id: "B",
        text:
          "Hi, could you please tell me the room for our next class? Thank you!",
        indicators: ["C", "D", "P", "CL"],
      },
      {
        id: "C",
        text:
          "Good day, I would like to kindly ask if you happen to know the room for our next class later.",
        indicators: ["D", "P", "CL"],
      },
      {
        id: "D",
        text:
          "Just checking, which room will we meet in for our next class?",
        indicators: ["C", "D", "CL"],
      },
    ],
  },
  {
    id: 2,
    prompt:
      "A group task is due today. You want to remind a teammate who might forget.",
    options: [
      { id: "A", text: "Don’t forget to submit your part today.", indicators: ["C", "D"] },
      {
        id: "B",
        text:
          "I’m sending this message to remind you again about the part you need to submit today.",
        indicators: ["D", "CL"],
      },
      {
        id: "C",
        text:
          "Hi, just a reminder to submit your part of the task today. Thank you!",
        indicators: ["C", "D", "P", "CL"],
      },
      {
        id: "D",
        text: "Hey, please make sure to submit your part today 🙂",
        indicators: ["C", "D", "P"],
      },
    ],
  },
  {
    id: 3,
    prompt:
      "You missed class due to a family emergency and want to inform your professor respectfully.",
    options: [
      {
        id: "A",
        text:
          "I would like to explain that I was unable to attend class because of a family emergency.",
        indicators: ["D", "P", "CL"],
      },
      { id: "B", text: "Sorry Mr./Ms., I couldn’t attend class today.", indicators: ["C", "P"] },
      { id: "C", text: "Something urgent came up at home, so I wasn’t able to attend class.", indicators: ["C", "D"] },
      {
        id: "D",
        text:
          "Good day Mr./Ms. [Name], I was absent from class due to a family emergency. I apologize for any inconvenience, and thank you for understanding.",
        indicators: ["C", "D", "P", "CL"],
      },
    ],
  },
  {
    id: 4,
    prompt:
      "You are still finalizing a file for submission and need to inform your group.",
    options: [
      {
        id: "A",
        text:
          "The reason for my late submission is that I am correcting several errors.",
        indicators: ["D", "CL"],
      },
      { id: "B", text: "I’ll submit it later.", indicators: ["C"] },
      {
        id: "C",
        text:
          "Hi, I will submit the file later as I am correcting some errors. Thank you for understanding.",
        indicators: ["C", "D", "P", "CL"],
      },
      { id: "D", text: "Still fixing the file; will submit shortly.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 5,
    prompt:
      "You need to tell a classmate which items to complete and submit today.",
    options: [
      { id: "A", text: "Please complete items 1–5.", indicators: ["C", "D"] },
      {
        id: "B",
        text: "Good day, please answer items 1–5 and submit them today. Thank you!",
        indicators: ["C", "D", "P", "CL"],
      },
      { id: "C", text: "You are required to answer items one to five and submit them today.", indicators: ["D", "CL"] },
      { id: "D", text: "Make sure to answer 1–5 and submit today. Thanks.", indicators: ["C", "D", "P"] },
    ],
  },
  {
    id: 6,
    prompt: "You are stuck on an assignment and want a classmate’s help.",
    options: [
      { id: "A", text: "I was wondering if you might be able to help me.", indicators: ["D", "P", "CL"] },
      { id: "B", text: "This is confusing.", indicators: ["C"] },
      { id: "C", text: "Hi, can you help me with this assignment, please? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "I’m kinda struggling with this assignment tbh.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 7,
    prompt: "You missed class and need the notes from a classmate.",
    options: [
      { id: "A", text: "U have notes???", indicators: ["C"] },
      { id: "B", text: "I was hoping you might have notes from class.", indicators: ["D", "P", "CL"] },
      { id: "C", text: "Hi, could you please send me your notes from class? Thanks a lot!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Did you take notes earlier?", indicators: ["C", "D"] },
    ],
  },
  {
    id: 8,
    prompt: "You need to confirm when an activity is due.",
    options: [
      { id: "A", text: "I want to ask something about the activity.", indicators: ["D", "CL"] },
      { id: "B", text: "When is the deadline?", indicators: ["C"] },
      { id: "C", text: "Hi, may I ask when the deadline for this activity is? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Just checking when the deadline is.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 9,
    prompt: "You need to move a meeting to another day.",
    options: [
      { id: "A", text: "Reschedule the meeting.", indicators: ["C"] },
      { id: "B", text: "Hi, is it possible to move our meeting to tomorrow? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "I was thinking about possibly moving our meeting.", indicators: ["D", "P", "CL"] },
      { id: "D", text: "Is it okay if we resched the meeting?", indicators: ["C", "D"] },
    ],
  },
  {
    id: 10,
    prompt: "You are confused about a specific step in the instructions.",
    options: [
      { id: "A", text: "There’s something I don’t understand.", indicators: ["D", "CL"] },
      { id: "B", text: "Hi, could you please explain Step 3? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "This part?", indicators: ["C"] },
      { id: "D", text: "I’m kinda confused about this part.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 11,
    prompt:
      "You’re messaging a classmate for the first time to ask about an activity.",
    options: [
      { id: "A", text: "Hi. What's the activity? Thank you.", indicators: ["C"] },
      { id: "B", text: "Send details.", indicators: ["CL"] },
      { id: "C", text: "Hi, I’m [Name]. I’d like to ask about the activity. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "I have a question.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 12,
    prompt: "You need clarification on a requirement from your professor.",
    options: [
      { id: "A", text: "Sir, what's the requirement?", indicators: ["C"] },
      { id: "B", text: "Explain this.", indicators: ["D", "CL"] },
      { id: "C", text: "Good day, Sir. May I ask for clarification regarding the requirement? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Sir, quick question.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 13,
    prompt:
      "You want to clarify a previous message that may have been misunderstood.",
    options: [
      { id: "A", text: "You misunderstood.", indicators: ["D"] },
      { id: "B", text: "I already explained this.", indicators: ["D", "CL"] },
      { id: "C", text: "Hi, sorry for the confusion. I meant the group output. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "That’s not what I meant.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 14,
    prompt: "You want to express a different opinion politely.",
    options: [
      { id: "A", text: "Obviously no.", indicators: ["D", "CL"] },
      { id: "B", text: "Hi, I understand your point, but I see it differently. Thank you.", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "That’s wrong.", indicators: ["D"] },
      { id: "D", text: "I don’t think that’s right.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 15,
    prompt: "You want to thank a classmate for helping you.",
    options: [
      { id: "A", text: "Ok.", indicators: ["D"] },
      { id: "B", text: "Hi, thank you very much for your help!", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "That’s it.", indicators: ["D"] },
      { id: "D", text: "Thanks!!", indicators: ["P"] },
    ],
  },
  {
    id: 16,
    prompt: "You want to clearly explain how to complete and submit a task.",
    options: [
      { id: "A", text: "Do the task.", indicators: ["C"] },
      { id: "B", text: "There are steps you need to follow.", indicators: ["D", "CL"] },
      { id: "C", text: "Hi, please finish the task, save it as a PDF, and submit it online. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Finish then submit.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 17,
    prompt: "You want to remind a classmate about submitting a file on time.",
    options: [
      { id: "A", text: "Don’t forget.", indicators: ["D"] },
      { id: "B", text: "Submit by Friday, please.", indicators: ["C", "D"] },
      { id: "C", text: "Hi, please submit the file by Friday. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Friday.", indicators: ["C"] },
    ],
  },
  {
    id: 18,
    prompt: "The deadline for a submission has been moved to Friday.",
    options: [
      { id: "A", text: "Friday now.", indicators: ["C"] },
      { id: "B", text: "It changed.", indicators: ["D"] },
      { id: "C", text: "Hi, the deadline has been moved to Friday. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "D", text: "Deadline moved.", indicators: ["C", "D"] },
    ],
  },
  {
    id: 19,
    prompt:
      "You want to clarify that you were referring to the individual task, not the group task.",
    options: [
      { id: "A", text: "Read carefully.", indicators: ["D", "CL"] },
      { id: "B", text: "Hi, to clarify, I meant the individual task. Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "That’s what I meant.", indicators: ["C", "D"] },
      { id: "D", text: "You misunderstood.", indicators: ["D"] },
    ],
  },
  {
    id: 20,
    prompt: "You want to confirm the meeting time with a classmate.",
    options: [
      { id: "A", text: "3pm.", indicators: ["C"] },
      { id: "B", text: "Hi, can we meet at 3:00 PM today? Thank you!", indicators: ["C", "D", "P", "CL"] },
      { id: "C", text: "Meet @ 3pm.", indicators: ["D"] },
      { id: "D", text: "Meet at 3pm.", indicators: ["C", "D"] },
    ],
  },
];

window.IMPROVEMENT_TIPS = {
  C: {
    header: "Your responses suggest that conciseness may be improved.",
    tips: [
      "Focus on the main point of your message before sending it.",
      "Remove extra words or repeated ideas that do not add meaning.",
      "Break long messages into shorter, simpler sentences.",
      "Use only the information needed for the receiver to understand your message.",
    ],
  },
  D: {
    header: "Your responses suggest that directness may be improved.",
    tips: [
      "State your purpose clearly at the start of the message.",
      "Make requests directly instead of relying on hints.",
      "Communicate one idea at a time to avoid confusion.",
      "Avoid vague or indirect language when expressing what you need.",
    ],
  },
  P: {
    header: "Your responses suggest that politeness may be improved.",
    tips: [
      "Begin conversations with a proper greeting, especially in first-time messages.",
      "Match your language to the formality of the conversation.",
      "Use polite expressions when disagreeing or correcting others.",
      "End conversations by expressing gratitude when appropriate.",
    ],
  },
  CL: {
    header: "Your responses suggest that clearness may be improved.",
    tips: [
      "Organize your message so ideas are easy to follow.",
      "Provide enough context so others can understand your message.",
      "Review grammar, spelling, and punctuation before sending.",
      "Clarify statements that may be misunderstood by the receiver.",
    ],
  },
};


window.findScenario = function(scenarioId) {
  return window.scenarios.find(function(s) { return s.id === scenarioId; });
};

window.findOption = function(scenario, optionId) {
  return scenario && scenario.options.find(function(o) { return o.id === optionId; });
};

window.getOptionFeedback = function(scenarioId, optionId, aggregatePercentages) {
  var scenario = window.findScenario(scenarioId);
  var option = window.findOption(scenario, optionId);
  if (!scenario || !option) {
    return { met: [], missed: [], tip: null };
  }
  var met = option.indicators.slice();
  var all = Object.keys(window.INDICATOR_NAMES);
  var missed = all.filter(function(k) { return met.indexOf(k) === -1; });

  var order = ["D", "CL", "C", "P"];
  var chosen = missed[0] || null;
  if (aggregatePercentages && missed.length) {
    chosen = missed.reduce(function(minK, k) {
      return aggregatePercentages[k] < (aggregatePercentages[minK] || Infinity) ? k : minK;
    }, missed[0]);
  } else if (missed.length) {
    for (var i = 0; i < order.length; ++i) {
      if (missed.indexOf(order[i]) !== -1) { chosen = order[i]; break; }
    }
    if (!chosen) chosen = missed[0];
  }

  var tip = chosen ? window.IMPROVEMENT_TIPS[chosen].tips[0] : null;
  return { met: met, missed: missed, tip: tip };
};

window.computePercentages = function(selections) {
  var counts = { C: 0, D: 0, P: 0, CL: 0 };
  var total = selections && selections.length ? selections.length : 0;
  if (!total) return { C: 0, D: 0, P: 0, CL: 0 };
  for (var i = 0; i < selections.length; ++i) {
    var sel = selections[i];
    var scenario = window.findScenario(sel.scenarioId);
    var option = window.findOption(scenario, sel.optionId);
    if (!option) continue;
    for (var j = 0; j < option.indicators.length; ++j) counts[option.indicators[j]] += 1;
  }
  return {
    C: Math.round((counts.C / total) * 100),
    D: Math.round((counts.D / total) * 100),
    P: Math.round((counts.P / total) * 100),
    CL: Math.round((counts.CL / total) * 100),
  };
};

window.lowestIndicator = function(percentages) {
  var entries = Object.entries(percentages);
  if (!entries.length) return null;
  return entries.reduce(function(min, cur) { return cur[1] < min[1] ? cur : min; })[0];
};

window.tipsForLowest = function(percentages) {
  var key = window.lowestIndicator(percentages);
  if (!key) return null;
  var obj = window.IMPROVEMENT_TIPS[key];
  return { indicator: key, name: window.INDICATOR_NAMES[key], header: obj.header, tips: obj.tips };
};

window.midwayMessage = function(percentages) {
  var key = window.lowestIndicator(percentages);
  if (!key) return null;
  var name = window.INDICATOR_NAMES[key];
  return name + " is currently your lowest-scoring indicator. Focus on stating your purpose clearly in the next scenarios.";
};

window.shuffleScenarios = function(list) {
  var arr = (list || window.scenarios).slice();
  for (var i = arr.length - 1; i > 0; i -= 1) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
};
