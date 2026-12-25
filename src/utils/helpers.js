
export function isDayLocked(day, currentDay) {
  return day > currentDay;
}

export function getNextDay(solved, currentDay) {
  for (let day = 1; day <= currentDay; day++) {
    if (!solved.includes(day)) {
      return day;
    }
  }

  return currentDay;
}

export function getDaysInPhase(days, phase) {
  return days.filter(
    (day) => day.day >= phase.range[0] && day.day <= phase.range[1],
  );
}

export function validateAuthCredentials({
  authMode,
  username,
  email,
  password,
}) {
  if (authMode === "signup") {
    if (!username || !email || !password) {
      return { error: "Please complete all fields." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Enter a valid email address." };
    }
    if (password.length < 6) {
      return { error: "Password must contain at least 6 characters." };
    }
    return { user: { username, email } };
  }

  if (!email || !password) {
    return { error: "Enter your email or username and password." };
  }
  return {
    user: {
      username: email.includes("@") ? email.split("@")[0] : email,
      email: email.includes("@") ? email : "demo@codingclub.dev",
    },
  };
}
