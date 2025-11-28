function getNumbers() {
  const input = document.getElementById("inputNumbers").value;
  return input.split(",").map(num => parseInt(num.trim())).filter(n => !isNaN(n));
}

function showResult(original, sorted) {
  document.getElementById("originalList").textContent = original.join(", ");
  document.getElementById("sortedList").textContent = sorted.join(", ");
}

function bubbleSort(arr) {
  let n = arr.length;
  let localArr = [...arr];
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (localArr[j] > localArr[j + 1]) {
        [localArr[j], localArr[j + 1]] = [localArr[j + 1], localArr[j]];
      }
    }
  }
  return localArr;
}

function selectionSort(arr) {
  let n = arr.length;
  let localArr = [...arr];
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (localArr[j] < localArr[minIndex]) {
        minIndex = j;
      }
    }
    [localArr[i], localArr[minIndex]] = [localArr[minIndex], localArr[i]];
  }
  return localArr;
}

function insertionSort(arr) {
  let n = arr.length;
  let localArr = [...arr];
  for (let i = 1; i < n; i++) {
    let key = localArr[i];
    let j = i - 1;
    while (j >= 0 && localArr[j] > key) {
      localArr[j + 1] = localArr[j];
      j--;
    }
    localArr[j + 1] = key;
  }
  return localArr;
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid)); 
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  let result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

async function showLoadingAndRunSort(sortFunction, sortName) {
  const originalNums = getNumbers();
  
  if (originalNums.length === 0) {
    Swal.fire({
      icon: 'warning',
      title: 'Atenção',
      text: 'Por favor, insira números válidos separados por vírgula.',
      confirmButtonText: 'OK',
      position: 'top-end',
      customClass: { popup: 'custom-toast' }
    });
    return;
  }

  Swal.fire({
    title: `Executando ${sortName}...`,
    html: `
      <div id="progressBarContainer" class="custom-progress-container">
        <div id="progressBar" class="custom-progress-bar"></div>
      </div>
    `,
    position: 'top-end',
    backdrop: false,
    showClass: { popup: 'swal2-show', backdrop: 'swal2-noanimation' },
    hideClass: { popup: 'animate__animated animate__fadeOutRight' },
    timer: 3000,
    allowOutsideClick: false,
    showConfirmButton: false,
    customClass: { popup: 'custom-toast' },
    didOpen: () => {
      const loader = Swal.getHtmlContainer().querySelector('.swal2-loading');
      if (loader) loader.style.display = 'none';

      const progressBar = document.getElementById('progressBar');
      if (progressBar) {
        setTimeout(() => {
            progressBar.style.width = '100%'; 
        }, 100); 
      }
    },
    willClose: () => {} 
  });
  
  const numsForSorting = [...originalNums];
  
  setTimeout(() => {
      const sorted = sortFunction(numsForSorting);
      
      showResult(originalNums, sorted);
      
      Swal.fire({
        toast: true,
        icon: 'success',
        title: 'Ordenação Concluída!',
        text: '',
        position: 'top-end',
        backdrop: false,
        showConfirmButton: false,
        timer: 2000,
        customClass: { popup: 'custom-success-toast', title: 'custom-toast-title', icon: 'custom-toast-icon' } 
      });
      
  }, 3000); 
}

function runBubbleSort() {
  showLoadingAndRunSort(bubbleSort, "Bubble Sort");
}

function runSelectionSort() {
  showLoadingAndRunSort(selectionSort, "Selection Sort");
}

function runInsertionSort() {
  showLoadingAndRunSort(insertionSort, "Insertion Sort");
}

function runMergeSort() {
  showLoadingAndRunSort(mergeSort, "Merge Sort");
}