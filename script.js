const input = document.getElementById('inputBox');
const buttons = document.querySelectorAll('.btn');

let expr = ""; 

const isOperator = ch => /[+\-*/]/.test(ch);

function updateDisplay(v) {
  input.value = v === "" ? "" : v;
}


function addInput(val) {
  if (!val) return;

 
  if (val === "00") {
    expr += "00";
    updateDisplay(expr);
    return;
  }

 
  if (val === "%") {
    if (/\d|\)/.test(expr.slice(-1))) {
      expr += "%";
      updateDisplay(expr);
    }
    return;
  }

  
  if (val === ".") {
    const lastOpIndex = Math.max(expr.lastIndexOf("+"), expr.lastIndexOf("-"), expr.lastIndexOf("*"), expr.lastIndexOf("/"));
    const segment = expr.slice(lastOpIndex + 1);
    if (segment.includes(".")) return;
    if (segment === "") expr += "0.";
    else expr += ".";
    updateDisplay(expr);
    return;
  }

  
  if (isOperator(val)) {
    if (expr === "" && val !== "-") return;            
    if (isOperator(expr.slice(-1))) {
      expr = expr.slice(0, -1) + val;           
    } else {
      expr += val;
    }
    updateDisplay(expr);
    return;
  }


  expr += val;
  updateDisplay(expr);
}


function deleteLast() {
  expr = expr.slice(0, -1);
  updateDisplay(expr);
}


function clearAll() {
  expr = "";
  updateDisplay(expr);
}

function showError() {
  input.value = "Error";
  expr = "";
  setTimeout(() => updateDisplay(""), 800);
}


function evaluateExpr() {
  if (!expr.trim()) return;

 
  if (!/^[0-9+\-*/().%\s]*$/.test(expr)) {
    showError();
    return;
  }

 
  const converted = expr.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

  try {
    // evaluate
    const result = Function('"use strict";return (' + converted + ')')();

    if (typeof result === "number" && isFinite(result)) {
      
      const rounded = Math.round(result * 1e12) / 1e12;
      expr = String(rounded);
      updateDisplay(expr);
    } else showError();
  } catch (e) {
    showError();
  }
}


buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const v = btn.dataset.value;
    if (v === "AC") clearAll();
    else if (v === "DEL") deleteLast();
    else if (v === "=") evaluateExpr();
    else addInput(v);
  });
});


document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { evaluateExpr(); e.preventDefault(); }
  else if (e.key === 'Backspace') { deleteLast(); e.preventDefault(); }
  else if (e.key === 'Escape') { clearAll(); }
  else if (/^[0-9]$/.test(e.key)) addInput(e.key);
  else if (e.key === '.') addInput('.');
  else if (['+','-','*','/','%'].includes(e.key)) addInput(e.key);
  
});
