window.onload=function(){
  var addsubject=document.getElementById("addSubject")
  addsubject.onclick=function(){

    // crate div
        var subjects=document.createElement("div");
        subjects.id="subjects";


    // create subject
        var subject=document.createElement("input");
        subject.id="subject";
        subject.placeholder="Subject";
        subject.name="subject";
        subject.type="text"
    
    // create full mark
        var fullMark=document.createElement("input");
        fullMark.value=100;
        fullMark.type="number"
        fullMark.name="fullMark"
        fullMark.placeholder="Full Marks";
   

    // create obtain marks
        var obtainMark=document.createElement("input");
        obtainMark.type="number";
        obtainMark.placeholder="Obtain marks";
        obtainMark.name="obtainMark"
        obtainMark.className="totalMarks"


    // create a table element
    var tableCreate=document.createElement("tr");
    tableCreate.style.width="100%";

    var tableRow=document.createElement("td");
    tableRow.colSpan="3"
    tableRow.style.alignItems="center"

    var tableRow2=document.createElement("td");
    tableRow2.colSpan=""
    tableRow2.style.alignItems="center";
    tableRow2.innerHTML=100;
    tableRow2.style.textAlign="center"

    var tableRow3=document.createElement("td");
    tableRow3.colSpan="2"
   tableRow3.style.alignItems="center"

  tableCreate.append(tableRow);
  tableCreate.append(tableRow2);
  tableCreate.append(tableRow3);

  var createT=document.getElementById("createT");
  createT.append(tableCreate);



    // create a delete button
    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML="<i class='fa-solid fa-trash'></i>"
    deleteBtn.type="button";
    deleteBtn.className="deleteBtn";
    deleteBtn.style.height="48px"
    deleteBtn.style.width="48px";
    deleteBtn.style.background="red"
    deleteBtn.style.borderRadius="50%";
    deleteBtn.style.display="flex";
    deleteBtn.style.alignItems="center";
    deleteBtn.style.justifyContent="center"
  
  // subjects append code
    subjects.append(subject);
    subjects.append(fullMark);
    subjects.append(obtainMark);
    subjects.append(deleteBtn)


// live value update on subject
    subject.oninput=function(){
      tableRow.innerHTML=this.value
      tableRow.style.textAlign="center"
    }

    fullMark.oninput=function(){
      tableRow2.innerHTML=this.value
      tableRow2.style.textAlign="center"
    }

    obtainMark.oninput=function(){
      tableRow3.innerHTML=this.value;
      tableRow3.style.textAlign="center"


      var obm=document.getElementsByClassName("totalMarks");
      var totalMarkTd = document.getElementById("total-mark-td")
      var totalMark=0
      for(var i=0; i<obm.length; i++){
        var num=Number(obm[i].value);
        totalMark = totalMark+num
        totalMarkTd.innerHTML=totalMark
      }
  

      // calculate persentage 

      var totalSubject=obm.length;
      var persentage=parseInt(totalMark/totalSubject);

      var persentageTd=document.getElementById("persentage")
      persentageTd.innerHTML=persentage+'%'
      

      // calculate grade

      var grade ='';
      if(persentage>90)grade='A+';

      else if(persentage > 80) grade ='A';

      else if(persentage > 70) grade ='B+'

      else if(persentage > 60) grade ='B'

      else if(persentage > 50) grade ='C'

      else if(persentage > 40) grade ='D'

      else grade='E';

      var gradeTd=document.getElementById("gradeTd");
      gradeTd.innerHTML=grade;
    }


    // remove subject click on button
deleteBtn.onclick=function(){
  subjects.remove()
  tableCreate.remove()
}

    // add your Subject
    var dynamicArea=document.getElementById("dynamicArea");
    dynamicArea.append(subjects)
  }

  // Uplod student img
  var studentImg=document.getElementById("studentImg");
  studentImg.onchange=function(){
    var file=this.files[0]
    var url=URL.createObjectURL(file);

    var studentPic=document.getElementById("studentPic");
    studentPic.src=url;
  }

  // upload college logo
  var collegeLogo = document.getElementById("collegeLogo");
  collegeLogo.onchange=function(){
    var file=this.files[0]
    var url=URL.createObjectURL(file);

    var logoPic = document.getElementById("logoPic");
     logoPic.src=url
  }

  // college name previw
  var collegeName = document.getElementById("collegeName");
  collegeName.oninput=function(){

  var collegeInputName=document.getElementById("collegeNameInput");
    collegeInputName.innerHTML=this.value;
  }

  // college address previw
  var addressInput = document.getElementById("addressInput");
  addressInput.oninput=function(){

  var address=document.getElementById("address");
  address.innerHTML=this.value;
  }

  // student name 
  var studentName = document.getElementById("studentName");
  studentName.oninput=function(){

  var name=document.getElementById("name");
  name.innerHTML=this.value;
  }

  // father name
  var fatherName=document.getElementById("fatherName");
  fatherName.oninput=function(){

  var fName = document.getElementById("fName");
  fName.innerHTML=this.value;  
  }

  // death of birth
  var deathofBirth = document.getElementById("deathofBirth");
  deathofBirth.oninput=function(){
    
  var birthDate = document.getElementById("birthDate");
  birthDate.innerHTML=this.value;
  }
  // select gender
  var selectGender = document.getElementById("selectGender");
  selectGender.oninput=function(){

  var gender = document.getElementById("gender");
  gender.innerHTML=this.value;
  }

  //select your class
  var classNumber = document.getElementById("classNumber");
  classNumber.oninput=function(){

  var classN = document.getElementById("class");
  classN.innerHTML=this.value
  }

  // write your Roll Number
  var rollNumber = document.getElementById("rollNumber");
  rollNumber.oninput=function(){

  var rollN=document.getElementById("rollN");
  rollN.innerHTML=this.value;
  }

  // export to pdf
  var btnD=document.getElementById("btn2");
  btnD.onclick=function(){
    var next = document.getElementById("secondDiv2")
    html2canvas(next).then(function(canvas){
     var photo = canvas.toDataURL();
     var a = document.createElement("a");
     a.href=photo;
     a.download="test.png";
     a.click();
     console.log(photo)
    });

  }

}