function codingScoreCheck(marks, cutoff) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const average = marks.reduce((sum, m) => sum + m, 0) / marks.length;

      if (average >= cutoff) {
        resolve(average);
      } else {
        reject("Sorry, you have not cleared the Coding Assessment.");
      }
    }, 2000);
  });
}


function technicalInterviewCheck(marks, cutoff) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const average = marks.reduce((sum, m) => sum + m, 0) / marks.length;

      if (average >= cutoff) {
        resolve(average);
      } else {
        reject("Sorry, you have not cleared the Technical Interview.");
      }
    }, 2000);
  });
}

function finalSelectionCheck(codingAverage, technicalAverage, cutoff) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const finalAverage = (codingAverage + technicalAverage) / 2;

      if (finalAverage >= cutoff) {
        resolve(finalAverage);
      } else {
        reject("Sorry, you have not cleared the final selection cutoff.");
      }
    }, 2000);
  });
}



const codingMarks = [80, 90, 85, 70, 95];
const codingCutoff = 75;

const technicalMarks = [88, 72, 91, 85, 78];
const technicalCutoff = 80;

const finalCutoff = 80;

let savedCodingAverage;

codingScoreCheck(codingMarks, codingCutoff)
  .then((codingAvg) => {
    console.log("Coding Assessment Cleared! Average Score: " + codingAvg);
    savedCodingAverage = codingAvg;
    return technicalInterviewCheck(technicalMarks, technicalCutoff);
  })
  .then((technicalAvg) => {
    console.log("Technical Interview Cleared! Average Score: " + technicalAvg);
    return finalSelectionCheck(savedCodingAverage, technicalAvg, finalCutoff);
  })
  .then((finalAvg) => {
    console.log("Congratulations! You have been selected! Final Average Score: " + finalAvg);
  })
  .catch((error) => {
    console.log(" " + error);
  });
