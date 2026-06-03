
let newCompound = document.querySelector('#new-compound');
let addCompoundBtn = document.querySelector('#add-compound-btn');
let compoundList = document.querySelector('#compound-list');

addCompoundBtn.addEventListener('click', function() {
    if (newCompound.value.trim() === "") {
        alert("복합명제를 입력해주세요");
        return;
    }
    let li = document.createElement('li');
    li.textContent = newCompound.value;

    let btn = document.createElement('button');
    btn.textContent = ' [X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        compoundList.removeChild(li);
    });
    li.appendChild(btn);
    compoundList.appendChild(li);
    newCompound.value = ''; 
    newCompound.focus(); 
});


let newPrimary = document.querySelector('#new-primary');
let addPrimaryBtn = document.querySelector('#add-primary-btn');
let primaryList = document.querySelector('#primary-list');

addPrimaryBtn.addEventListener('click', function() {
    if (newPrimary.value.trim() === "") {
        alert("단순명제를 입력해주세요");
        return;
    }
    let li = document.createElement('li');
    li.textContent = newPrimary.value;

    let btn = document.createElement('button');
    btn.textContent = ' [X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        primaryList.removeChild(li);
    });
    li.appendChild(btn);
    primaryList.appendChild(li);
    newPrimary.value = '';
    newPrimary.focus();
});


let newSymbolic = document.querySelector('#new-symbolic');
let ns1 = document.querySelector('#ns1');
let ns2 = document.querySelector('#ns2');
let ns3 = document.querySelector('#ns3');
let ruleSelect = document.querySelector('#natual-deduction-rule');
let addSymbolicBtn = document.querySelector('#add-symbolic-btn');
let symbolicList = document.querySelector('#symbolic-list');

addSymbolicBtn.addEventListener('click', function() {
    if (newSymbolic.value.trim() === "") {
        alert("기호명제를 입력해주세요");
        return;
    }

    let references = [ns1.value.trim(), ns2.value.trim(), ns3.value.trim()].filter(num => num !== "");
    let refText = references.length > 0 ? ` (${references.join(', ')})` : "";
    
    let finalStatement = `${newSymbolic.value}${refText} [${ruleSelect.value}]`;

    let li = document.createElement('li');
    li.textContent = finalStatement;

    let btn = document.createElement('button');
    btn.textContent = ' [X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        symbolicList.removeChild(li);
    });
    li.appendChild(btn);
    symbolicList.appendChild(li);


    newSymbolic.value = '';
    ns1.value = '';
    ns2.value = '';
    ns3.value = '';
    newSymbolic.focus();
});

function insertSymbol(symbol) {
    newSymbolic.value += symbol;
    newSymbolic.focus();
}

document.querySelector('#not-btn').addEventListener('click', () => insertSymbol('∼'));
document.querySelector('#and-btn').addEventListener('click', () => insertSymbol('∧'));
document.querySelector('#or-btn').addEventListener('click', () => insertSymbol('∨'));
document.querySelector('#imp-btn').addEventListener('click', () => insertSymbol('→'));
document.querySelector('#bi-imp-btn').addEventListener('click', () => insertSymbol('↔'));
document.querySelector('#open-assumption-btn').addEventListener('click', () => insertSymbol('[[ '));
document.querySelector('#close-assumption-btn').addEventListener('click', () => insertSymbol(' ]]'));