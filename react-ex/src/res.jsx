import jsPDF from "jspdf";
import { useEffect, useState } from "react";

function BarChart() {
  const [datas,setDatas]=useState({
    sname:"",
    address:"",
    pno:"",
    mail:"",
    linked:"",
    loc:"",
    mark10:"",
    mark11:"",
    mark12:"",
    sch10:"",
    sch11:"",
    sch12:"",
    ps10:"",
    ps11:"",
    ps12:"",
    ps:"",
    cour:"",
    uname:"",
    skill:"",
    obj:"",
    pro:"",
    lan:"",
    prodes:""
  })
  const handchange=(e)=>{
    const{name,value}=e.target;
    setDatas((prev)=>({...prev,[name]:value}));
  };
  const insert=()=>{
    setlang((prev)=>{
      const arr=[...prev];
      arr.push(...datas.lan.split(",").map(a=>a.trim()))
      return arr;
    })
  }
  
  const[skills,setSkills]=useState([]);
  const[lang,setlang]=useState([]);
  const [projects, setProjects] = useState([]);
  console.log(JSON.stringify(lang)); 
  const proj=()=>{
    setProjects((prev)=>[
      ...prev,
      {pro: datas.pro, prodes: datas.prodes}
      ])
  }
  const handclick=()=>{
    setSkills((prev) => {
      const arr=[...prev];
      arr.push(...datas.skill.split(",").map(a=>a.trim()))
      return arr;
    });
  }
  function createPDF() {
      const doc = new jsPDF();
      doc.setFont("helvetica", "bold")
      doc.setFontSize(21.5)
      doc.text(datas.sname, 105, 20, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11.5)
      doc.text(datas.address, 105, 30, { align: "center" });
      doc.text(`${datas.pno} | ${datas.mail} | ${datas.linked} | ${datas.loc}`, 105, 40, { align: "center" });
      doc.setFont("helvetica", "bold")
      doc.text("Objective", 20, 60);
      doc.line(20, 65, 190, 65);
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(datas.obj, 170);
      doc.text(lines, 20, 70);
      const nextY = 70 + lines.length * 7 + 5;
      doc.setFont("helvetica", "bold")
      doc.text("Education", 20, nextY-10);
      doc.line(20, nextY-5, 190, nextY-5);
      doc.setFont("helvetica", "bold") 
      doc.text(datas.uname, 20, nextY );
      doc.setFont("helvetica", "normal");
      doc.text(datas.ps, 190, nextY, { align: "right" });
      doc.text(datas.cour, 20, nextY + 5);
      doc.setFont("helvetica", "bold")
      doc.text(datas.sch12, 20, nextY + 15);
      doc.setFont("helvetica", "normal");
      doc.text(datas.mark12, 20, nextY + 20);
      doc.text(datas.ps12, 190, nextY + 15, { align: "right" });
      doc.setFont("helvetica", "bold")
      doc.text(datas.sch11, 20, nextY + 30);
      doc.setFont("helvetica", "normal");
      doc.text(datas.mark11, 20, nextY + 35);
      doc.text(datas.ps11, 190, nextY + 30, { align: "right" });
      doc.setFont("helvetica", "bold")
      doc.text(datas.sch10, 20, nextY + 45);
      doc.setFont("helvetica", "normal");
      doc.text(datas.mark10, 20, nextY + 50);
      doc.text(datas.ps10, 190, nextY + 45, { align: "right" });
      doc.setFont("helvetica", "bold")
      doc.text("Skills",20,nextY+60);
      doc.line(20,nextY+65,190,nextY+65);
      doc.setFont("helvetica", "normal");
      skills.forEach((a, i) => {
    doc.text(a, 20, nextY + 70 + (i *5));
});
      const lastY = nextY + 70 + ((skills.length - 1) * 5);
      doc.setFont("helvetica", "bold")
      doc.text("Projects",20,lastY+10);
      doc.line(20,lastY+15,190,lastY+15)
      let y = lastY + 10 +15;
      projects.forEach((a, i) => {
        const li = doc.splitTextToSize(a.prodes, 170);
        if (y + 10 + li.length * 5 > 280) {
           doc.addPage(); y = 20;
        }
        doc.setFont("helvetica", "bold")
        doc.text(`${i + 1}. ${a.pro}`, 20, y);
        doc.setFont("helvetica", "normal");
        y += 5;
        doc.text(li, 20, y);
        y += li.length * 5 + 5;
      });
      doc.setFont("helvetica", "bold")
      doc.text("Languages",20,y);
      doc.line(20,y+5,190,y+5);
      doc.setFont("helvetica", "normal");
      lang.forEach((a,i)=>{
        doc.text(a,20,y+10+(i*5))
      });
      doc.save(`${datas.sname}_CV.pdf`);
//       const pdfURL = doc.output("bloburl");
// window.open(pdfURL, "_blank");
  }

  return (
    <>
            <h2>PDF Creation</h2>
            Name:<input type="text" name="sname" value={datas.sname} onChange={handchange}/><br/><br/>
            Address:<input type="text" name="address" value={datas.address} onChange={handchange}/><br/><br/>
            Phone No:<input type="text" name="pno" value={datas.pno} onChange={handchange}/><br/><br/>
            Mail:<input type="text" name="mail" value={datas.mail} onChange={handchange}/><br/><br/>
            LinkedIn<input type="text" name="linked" value={datas.linked} onChange={handchange}/><br/><br/>
            location<input type="text" name="loc" value={datas.loc} onChange={handchange}/><br/><br/>
            Objective<textarea type="text" name="obj"value={datas.obj} onChange={handchange}/><br/><br/>
            10th score::<input type="text" name="mark10" value={datas.mark10} onChange={handchange}/><br/><br/>
            school:<input type="text" name="sch10" value={datas.sch10} onChange={handchange}/><br/><br/>
            year passed out:<input type="text" name="ps10" value={datas.ps10} onChange={handchange}/><br/><br/>
            11th score:<input type="text" name="mark11" value={datas.mark11} onChange={handchange}/><br/><br/>
            school:<input type="text" name="sch11" value={datas.sch11} onChange={handchange}/><br/><br/>
            year passed out:<input type="text" name="ps11" value={datas.ps11} onChange={handchange}/><br/><br/>
            12th score:<input type="text" name="mark12" value={datas.mark12} onChange={handchange}/><br/><br/>
            school:<input type="text" name="sch12" value={datas.sch12} onChange={handchange}/><br/><br/>
            year passed out:<input type="text" name="ps12" value={datas.ps12} onChange={handchange}/><br/><br/>
            University name(B.E):<input type="text" name="uname" value={datas.uname} onChange={handchange}/><br/><br/>
            course:<input type="text" name="cour" value={datas.cour} onChange={handchange}/><br/><br/>
            year passed out:<input type="text" name="ps" value={datas.ps} onChange={handchange}/><br/><br/>
            skills<input type="text" name="skill" value={datas.skill} placeholder="Ex:java,python" onChange={handchange}/><br/><br/>
            <button onClick={handclick}>Add</button><br/><br/>
            project:<input type="text" name="pro" value={datas.pro} placeholder="oneby one add" onChange={handchange}/><br/><br/>
            project discrebtion<textarea type="text-area" name="prodes" value={datas.prodes} onChange={handchange}/><br/><br/>
            <button onClick={proj}>Add</button><br/><br/>
            Known Languages:<input type="text" name="lan" value={datas.lan} onChange={handchange} /><br/><br/>
            <button onClick={insert}>Add</button><br/><br/>
            <button onClick={createPDF}>
                Download PDF
            </button>
        </>
    );
}

export default BarChart;