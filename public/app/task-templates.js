// Task templates for onboarding
// Users can pick from these to populate their workspace

export const taskTemplates = {
  household: {
    name: "Household",
    tasks: [
      { name: "Clean bathroom", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Vacuum floors", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Mop floors", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Clean kitchen surfaces", intervalDays: 3, intervalHours: 0, category: "Must" },
      { name: "Take out trash", intervalDays: 3, intervalHours: 0, category: "Must" },
      { name: "Take out recycling", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Do laundry", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Change bed sheets", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Clean refrigerator", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Dust surfaces", intervalDays: 14, intervalHours: 0, category: "Could" },
      { name: "Clean windows", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Water plants", intervalDays: 3, intervalHours: 0, category: "Should" },
    ]
  },
  kitchen: {
    name: "Kitchen",
    tasks: [
      { name: "Wash dishes", intervalDays: 1, intervalHours: 0, category: "Must" },
      { name: "Wipe down stove", intervalDays: 3, intervalHours: 0, category: "Should" },
      { name: "Clean microwave", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Empty dishwasher", intervalDays: 1, intervalHours: 0, category: "Must" },
      { name: "Clean coffee maker", intervalDays: 14, intervalHours: 0, category: "Could" },
      { name: "Organize pantry", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Check expiration dates", intervalDays: 30, intervalHours: 0, category: "Should" },
    ]
  },
  pets: {
    name: "Pet Care",
    tasks: [
      { name: "Feed pets", intervalDays: 0, intervalHours: 12, category: "Must" },
      { name: "Walk dog", intervalDays: 1, intervalHours: 0, category: "Must" },
      { name: "Clean litter box", intervalDays: 2, intervalHours: 0, category: "Must" },
      { name: "Brush pet", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Refill water bowl", intervalDays: 1, intervalHours: 0, category: "Must" },
      { name: "Clean pet bedding", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Pet medication", intervalDays: 1, intervalHours: 0, category: "Must" },
    ]
  },
  kids: {
    name: "Kids & Family",
    tasks: [
      { name: "Pack school lunches", intervalDays: 1, intervalHours: 0, category: "Must" },
      { name: "Check backpacks", intervalDays: 1, intervalHours: 0, category: "Should" },
      { name: "Homework check-in", intervalDays: 1, intervalHours: 0, category: "Should" },
      { name: "Clean kids' rooms", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Wash kids' laundry", intervalDays: 4, intervalHours: 0, category: "Should" },
      { name: "Rotate toys", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Update school calendar", intervalDays: 7, intervalHours: 0, category: "Should" },
    ]
  },
  yard: {
    name: "Yard & Outdoor",
    tasks: [
      { name: "Mow lawn", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Water garden", intervalDays: 2, intervalHours: 0, category: "Should" },
      { name: "Pull weeds", intervalDays: 14, intervalHours: 0, category: "Could" },
      { name: "Trim hedges", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Clean gutters", intervalDays: 90, intervalHours: 0, category: "Could" },
      { name: "Check outdoor lights", intervalDays: 30, intervalHours: 0, category: "Could" },
    ]
  },
  car: {
    name: "Vehicle",
    tasks: [
      { name: "Check tire pressure", intervalDays: 30, intervalHours: 0, category: "Should" },
      { name: "Wash car", intervalDays: 14, intervalHours: 0, category: "Could" },
      { name: "Clean car interior", intervalDays: 14, intervalHours: 0, category: "Could" },
      { name: "Check oil level", intervalDays: 30, intervalHours: 0, category: "Should" },
      { name: "Fill windshield fluid", intervalDays: 30, intervalHours: 0, category: "Could" },
    ]
  },
  selfcare: {
    name: "Self Care",
    tasks: [
      { name: "Exercise", intervalDays: 2, intervalHours: 0, category: "Should" },
      { name: "Meditate", intervalDays: 1, intervalHours: 0, category: "Could" },
      { name: "Take vitamins", intervalDays: 1, intervalHours: 0, category: "Should" },
      { name: "Schedule haircut", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Review budget", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Call family/friends", intervalDays: 7, intervalHours: 0, category: "Should" },
    ]
  },
  roommates: {
    name: "Roommate Duties",
    tasks: [
      { name: "Clean common areas", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Buy household supplies", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Pay utilities", intervalDays: 30, intervalHours: 0, category: "Must" },
      { name: "Take out trash (rotating)", intervalDays: 7, intervalHours: 0, category: "Must" },
      { name: "Clean shared bathroom", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Quiet hours check-in", intervalDays: 30, intervalHours: 0, category: "Could" },
    ]
  },
  classroom: {
    name: "Classroom (Teachers)",
    tasks: [
      { name: "Grade assignments", intervalDays: 3, intervalHours: 0, category: "Must" },
      { name: "Update gradebook", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Prepare lesson plans", intervalDays: 7, intervalHours: 0, category: "Must" },
      { name: "Contact parents", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Organize classroom", intervalDays: 7, intervalHours: 0, category: "Could" },
      { name: "Review student progress", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Order supplies", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Update bulletin board", intervalDays: 30, intervalHours: 0, category: "Could" },
    ]
  },
  maintenance: {
    name: "Home Maintenance",
    tasks: [
      { name: "Test smoke detectors", intervalDays: 30, intervalHours: 0, category: "Should" },
      { name: "Replace smoke detector batteries", intervalDays: 180, intervalHours: 0, category: "Could" },
      { name: "Check fire extinguisher", intervalDays: 180, intervalHours: 0, category: "Could" },
      { name: "Replace HVAC filter", intervalDays: 90, intervalHours: 0, category: "Should" },
      { name: "Clean dryer vent", intervalDays: 180, intervalHours: 0, category: "Should" },
      { name: "Clean dishwasher filter", intervalDays: 30, intervalHours: 0, category: "Should" },
      { name: "Flush water heater", intervalDays: 365, intervalHours: 0, category: "Could" },
      { name: "Clean range hood filter", intervalDays: 90, intervalHours: 0, category: "Could" },
      { name: "Check caulking/grout", intervalDays: 180, intervalHours: 0, category: "Could" },
      { name: "Test garage door safety", intervalDays: 90, intervalHours: 0, category: "Could" },
      { name: "Clean garbage disposal", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Inspect weather stripping", intervalDays: 180, intervalHours: 0, category: "Could" },
    ]
  },
  relationships: {
    name: "Relationships",
    tasks: [
      { name: "Schedule date night", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Write a note of gratitude", intervalDays: 7, intervalHours: 0, category: "Could" },
      { name: "Contact an old friend", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Buy flowers", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Call mom", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Call dad", intervalDays: 7, intervalHours: 0, category: "Should" },
      { name: "Check in with siblings", intervalDays: 14, intervalHours: 0, category: "Should" },
      { name: "Plan a friend hangout", intervalDays: 30, intervalHours: 0, category: "Could" },
      { name: "Send a thinking-of-you text", intervalDays: 7, intervalHours: 0, category: "Could" },
      { name: "Remember important dates", intervalDays: 30, intervalHours: 0, category: "Should" },
      { name: "Ask partner about their day", intervalDays: 1, intervalHours: 0, category: "Should" },
      { name: "Do something kind unprompted", intervalDays: 3, intervalHours: 0, category: "Could" },
    ]
  }
};

export default taskTemplates;
