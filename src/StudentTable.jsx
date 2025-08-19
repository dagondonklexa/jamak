import "./index.css";

function StudentTable( {data} )
{
    return(
        <table>
            <thead>
                <tr>
                    <td>Student ID</td>
                    <td>name</td>
                    <td>Course</td>
                    <td>Year</td>
                </tr>
            </thead>
            <tbody>
                {data.map((items, index) => (
                    <tr key={index}>
                        <td>{items.id}</td>
                        <td>{items.name}</td>
                        <td>{items.course}</td>
                        <td>{items.year}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StudentTable;