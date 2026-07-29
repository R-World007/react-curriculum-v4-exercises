//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  const name = 'Oz';
  const age = 20;
  const hobbies = ['coding', 'music', 'cooking'];
  return (
    <div>
      {/* add JSX here */}
      <h1>About Me</h1>
      <p>
        My name is {name} and I am {age} years old.
      </p>
      <p>Aim high Fly high</p>
      <p>My hobbies include:{hobbies.join(', ')}</p>
      <p> Student output will go here </p>
    </div>
  );
}
