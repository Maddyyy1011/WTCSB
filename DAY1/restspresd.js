const averageMarks = (marks) => {
  const sum = marks.reduce((total, mark) => total + mark, 0);
  const average = sum / marks.length;

  return average >= 40 ? "Pass" : "Fail";
};
console.log(averageMarks([50, 60, 40, 30])); 
console.log(averageMarks([20, 35, 30]));    
