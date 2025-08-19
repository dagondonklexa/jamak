import StudentTable from "./StudentTable.jsx";

function App() {
  
  const myarray = [
    {
      id: 1,
      name: "jamak",
      course: "BSIT",
      year: "4th year"
    },
    {
      id: 2,
      name: "john",
      course: "BEED",
      year: "2nd year"
    },
    {
      id: 3,
      name: "ian",
      course: "BSED",
      year: "1st year"
    }
  ]
  return (
    <>
      <StudentTable data={myarray} />
    </>
  )
}

export default App
