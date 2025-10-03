let userData = {};

  function register() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = parseInt(document.getElementById("age").value);
    let errorMsg = document.getElementById("errorMsg");

    try {
      if (!name || !email || isNaN(age)) {
        throw "All fields are required!";
      }
      if (age < 12) {
        throw "Age must be 12 or above.";
      }

      userData = { name, email, age };
      document.getElementById("registrationForm").classList.add("hidden");
      document.getElementById("quizSection").classList.remove("hidden");
    } catch (err) {
      errorMsg.innerText = err;
    }
  }

  function submitQuiz() {
    let answers = {
      q1: "8",
      q2: "Paris",
      q3: "JavaScript"
    };

    let form = document.getElementById("quizForm");
    let score = 0;
    let total = 3;

    if (form.q1.value === answers.q1) score++;
    if (form.q2.value === answers.q2) score++;
    if (form.q3.value === answers.q3) score++;

    document.getElementById("quizSection").classList.add("hidden");
    document.getElementById("resultSection").classList.remove("hidden");

    // Promise with delay
    new Promise((resolve) => {
      document.getElementById("resultBox").innerHTML = "<p>Calculating result...</p>";
      setTimeout(() => {
        resolve();
      }, 2500);
    }).then(() => {
      let percentage = (score / total) * 100;
      let grade;
      if (percentage >= 80) grade = "A";
      else if (percentage >= 50) grade = "B";
      else grade = "C";

      let timestamp = new Date().toLocaleString();

      let result = {
        name: userData.name,
        email: userData.email,
        age: userData.age,
        score: score,
        total: total,
        percentage: percentage.toFixed(2) + "%",
        grade: grade,
        timestamp: timestamp
      };

      document.getElementById("resultBox").innerHTML = `
        <p><b>Name:</b> ${result.name}</p>
        <p><b>Email:</b> ${result.email}</p>
        <p><b>Age:</b> ${result.age}</p>
        <p><b>Score:</b> ${result.score}/${result.total}</p>
        <p><b>Percentage:</b> ${result.percentage}</p>
        <p><b>Grade:</b> ${result.grade}</p>
        <p><b>Timestamp:</b> ${result.timestamp}</p>
      `;
      document.getElementById("jsonOutput").innerText = JSON.stringify(result, null, 2);
    });
  }
