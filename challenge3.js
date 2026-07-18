let studentName;
let attendance;
let midtermScore;
let finalExamScore;
let assignmentScore;
let tuitionStatus;

let totalScore;
let letterGrade;
let academicStatus;

studentName = prompt("Enter Student Name:");
attendance = Number(prompt("Enter Attendance Percentage:"));
midtermScore = Number(prompt("Enter Midterm Score:"));
finalExamScore = Number(prompt("Enter Final Exam Score:"));
assignmentScore = Number(prompt("Enter Assignment Score:"));
tuitionStatus = prompt("Is Tuition Paid? (yes/no)").toLowerCase();

if (tuitionStatus !== "yes") {
    console.log("Results cannot be viewed because tuition is unpaid.");
} else {

    if (attendance < 75) {
        academicStatus = "Fail";
        console.log("Attendance is below the required percentage.");
        console.log("Academic Status: " + academicStatus);
    } else {
        totalScore = midtermScore + finalExamScore + assignmentScore;

        if (totalScore >= 90) {
            letterGrade = "A";
        } else if (totalScore >= 80) {
            letterGrade = "B";
        } else if (totalScore >= 70) {
            letterGrade = "C";
        } else if (totalScore >= 60) {
            letterGrade = "D";
        } else {
            letterGrade = "F";
        }

        if (letterGrade === "F") {
            academicStatus = "Fail";
        } else {
            academicStatus = "Pass";
        }

        console.log("= STUDENT RESULT =");
        console.log("Student Name: " + studentName);
        console.log("Attendance: " + attendance + "%");
        console.log("Total Score: " + totalScore);
        console.log("Letter Grade: " + letterGrade);
        console.log("Academic Status: " + academicStatus);

        if (letterGrade === "A") {

            console.log("Congratulations! You are eligible for a scholarship.");
        }
    }
}