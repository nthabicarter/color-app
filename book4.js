const canvas = document.getElementById('drawingCanvas');
    const ctx = canvas.getContext('2d');
    const brushBtn = document.getElementById('brushBtn');
    const eraserBtn = document.getElementById('eraserBtn');
    const colorPicker = document.getElementById('colorPicker');
    const brushSize = document.getElementById('brushSize');
    const clearBtn = document.getElementById('clearBtn');
    const saveBtn = document.getElementById('saveBtn');
    const canvasContainer = document.getElementById('canvasContainer');

    let drawing = false;
    let currentTool = 'brush';

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function startDrawing(e) {
      drawing = true;
      draw(e);
    }

    function stopDrawing() {
      drawing = false;
      ctx.beginPath();
    }

    function draw(e) {
      if (!drawing) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ctx.lineWidth = brushSize.value;

      if (currentTool === 'eraser') {
        ctx.strokeStyle = 'white';
      } else {
        ctx.strokeStyle = colorPicker.value;
      }

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    canvas.addEventListener('mousemove', draw);

    brushBtn.addEventListener('click', () => {
      currentTool = 'brush';
      brushBtn.classList.add('active-tool');
      eraserBtn.classList.remove('active-tool');
    });

    eraserBtn.addEventListener('click', () => {
      currentTool = 'eraser';
      eraserBtn.classList.add('active-tool');
      brushBtn.classList.remove('active-tool');
    });

    clearBtn.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      document.querySelectorAll('.floating-sticker').forEach(el => {
        el.remove();
      });
    });

    saveBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'drawing.png';
      link.href = canvas.toDataURL();
      link.click();
    });

    // Stickers
    document.querySelectorAll('.sticker').forEach(sticker => {
      sticker.addEventListener('click', () => {
        createSticker(sticker.textContent);
      });
    });

    function createSticker(emoji) {
      const sticker = document.createElement('div');
      sticker.classList.add('floating-sticker');
      sticker.textContent = emoji;

      sticker.style.left = '200px';
      sticker.style.top = '120px';

      canvasContainer.appendChild(sticker);

      makeDraggable(sticker);
    }

    function makeDraggable(element) {
      let offsetX = 0;
      let offsetY = 0;
      let isDragging = false;

      element.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - element.offsetLeft;
        offsetY = e.clientY - element.offsetTop;
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        element.style.left = `${e.clientX - offsetX}px`;
        element.style.top = `${e.clientY - offsetY}px`;
      });

      document.addEventListener('mouseup', () => {
        isDragging = false;
      });

      // Double click to resize
      element.addEventListener('dblclick', () => {
        const currentSize = parseInt(window.getComputedStyle(element).fontSize);
        element.style.fontSize = (currentSize + 10) + 'px';
      });
    }

    // Touch Support
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      startDrawing(e.touches[0]);
    });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      draw(e.touches[0]);
    });

    canvas.addEventListener('touchend', stopDrawing);
