 const answers = {
    "main-text0": ["went","ate","played","took","saw","did","rained","cooked","wrote","bought","had","swam","read","met","ran","made","drank","said","came","found"],
    "main-text1": ["was","went","were","played","didn't watch","were","rained","didn't eat","read","visited","were","didn't do","studied","was","wrote","didn't go","was","made","was","saw"],
    "main-text2": ["Were","was","did","Was","was","Did","didn’t","was","did","Was","was","did","Were","wasn’t","were","Was","Were","were","Did","didn’t"]
};


window.checkExercise = function(className){
  const elements = document.querySelectorAll(`.${className} select, .${className} input`);
  elements.forEach((el,i)=>{
    if((el.value || el.value.trim()) === answers[className][i]){
      el.style.backgroundColor = "#008000";
      el.style.color = "#fff";
    } else {
      el.style.backgroundColor = "#ff0000";
      el.style.color = "#fff";
    }
  });
};