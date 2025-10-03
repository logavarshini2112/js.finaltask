let userInfo = {};

    function registerUser() {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const age = parseInt(document.getElementById('age').value);
      const errorMsg = document.getElementById('errorMsg');

      if (!name || !email || !age) {
        errorMsg.textContent = "All fields are required!";
        return;
      } else if (age < 12) {
        errorMsg.textContent = "You must be 12 or older to play!";
        return;
      }

      errorMsg.textContent = "";
      userInfo = { name, email, age };
      document.getElementById('registerSection').style.display = "none";
      document.getElementById('quizSection').style.display = "block";
    }

    function submitQuiz() {
      const form = document.getElementById('quizForm');
      const answers = new FormData(form);
      let userScore = 0;
      let totalQuestions = 3;

      
      const correctAnswers = {
        q1: "pomology",
        q2: "5 June",
        q3: "Bombay"
      };

     
      new Promise((resolve) => {
        setTimeout(() => {
          for (let [key, value] of answers.entries()) {
            if (value === correctAnswers[key]) {
              userScore++;
            }
          }
          resolve(userScore);
        }, 2000);
      }).then(score => {
        const percentage = (score / totalQuestions) * 100;
        let grade = "";

        if (percentage === 100) grade = "A+";
        else if (percentage >= 70) grade = "A";
        else if (percentage >= 50) grade = "B";
        else grade = "C";

        const timestamp = new Date().toLocaleString();

        const resultData = {
          ...userInfo,
          score,
          percentage: percentage.toFixed(2) + "%",
          grade,
          timestamp
        };

        // Display results
        document.getElementById('quizSection').style.display = "none";
        document.getElementById('resultSection').style.display = "block";
        document.getElementById('scoreDisplay').textContent = `Score: ${score} / ${totalQuestions}`;
        document.getElementById('gradeDisplay').textContent = `Grade: ${grade}`;
        document.getElementById('timeDisplay').textContent = `Completed on: ${timestamp}`;
        document.getElementById('jsonDisplay').textContent = JSON.stringify(resultData, null, 2);
      });
    }
  