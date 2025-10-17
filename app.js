(function(){
  'use strict';

  const $ = (sel) => /** @type {HTMLInputElement} */(document.querySelector(sel));
  const out = (sel) => /** @type {HTMLOutputElement} */(document.querySelector(sel));

  const inputA = $('#input-a');
  const inputB = $('#input-b');
  const inputC = $('#input-c');
  const output = out('#result');
  const errorBox = /** @type {HTMLElement} */(document.querySelector('#error'));
  const degMode = /** @type {HTMLInputElement} */(document.querySelector('#deg-mode'));

  function parseValue(input){
    const value = input.value.trim();
    if(value === '') return { ok:false, value:NaN, message:`${input.id.replace('input-','')} is empty` };
    const num = Number(value);
    if(Number.isNaN(num)) return { ok:false, value:NaN, message:`${input.id.replace('input-','')} is not a number` };
    return { ok:true, value:num };
  }

  function setResult(value){
    output.value = String(value);
  }

  function setError(message){
    errorBox.textContent = message || '';
  }

  function toRadians(x){
    return degMode.checked ? (x * Math.PI / 180) : x;
  }

  function getABC(){
    const pa = parseValue(inputA);
    const pb = parseValue(inputB);
    const pc = parseValue(inputC);
    const errors = [pa,pb,pc].filter(r => !r.ok).map(r => r.message).join('; ');
    return { a: pa.value, b: pb.value, c: pc.value, ok: errors.length === 0, errors };
  }

  function computeMax(){
    const { a,b,c,ok,errors } = getABC();
    if(!ok){ setError(errors); return; }
    setError('');
    setResult(Math.max(a,b,c));
  }

  function computeMin(){
    const { a,b,c,ok,errors } = getABC();
    if(!ok){ setError(errors); return; }
    setError('');
    setResult(Math.min(a,b,c));
  }

  function computeSinA(){
    const { a, ok, errors } = getABC();
    if(!ok){ setError(errors); return; }
    setError('');
    setResult(Math.sin(toRadians(a)));
  }

  function computeCosA(){
    const { a, ok, errors } = getABC();
    if(!ok){ setError(errors); return; }
    setError('');
    setResult(Math.cos(toRadians(a)));
  }

  function computePow(){
    const pa = parseValue(inputA);
    const pb = parseValue(inputB);
    const errors = [pa,pb].filter(r => !r.ok).map(r => r.message).join('; ');
    if(errors){ setError(errors); return; }
    setError('');
    setResult(Math.pow(pa.value, pb.value));
  }

  // Wire events
  document.querySelector('#btn-max').addEventListener('click', computeMax);
  document.querySelector('#btn-min').addEventListener('click', computeMin);
  document.querySelector('#btn-sin').addEventListener('click', computeSinA);
  document.querySelector('#btn-cos').addEventListener('click', computeCosA);
  document.querySelector('#btn-pow').addEventListener('click', computePow);

  // Initialize default computation example
  computeSinA();
})();
