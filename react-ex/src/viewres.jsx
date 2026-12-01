import { Link } from "react-router-dom";

function ViewRes() {
const pdfDataURL = localStorage.getItem("createdResume");


const openResume = () => {
    if (pdfDataURL) {
        const newTab = window.open(pdfDataURL, "_blank");

        if (!newTab) {
            alert("Please allow pop-ups in your browser.");
        }
    } else {
        alert("Please create your resume first!");
    }
};

return (
    <>
        <h2>View Resume</h2>

        <button onClick={openResume}>
            Open Created Resume
        </button>

        <br />
        <br />

        <Link to="/res">Back to Resume Builder</Link>
    </>
);


}

export default ViewRes;
