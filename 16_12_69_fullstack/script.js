document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const editToggle = document.getElementById('edit-toggle');
  const printBtn = document.getElementById('print-btn');
  const editableElements = document.querySelectorAll('.editable');
  const progressBars = document.querySelectorAll('.progress');

  
  setTimeout(() => {
    progressBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth;
    });
  }, 150);

 
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  });

  
  let isEditing = false;
  editToggle.addEventListener('click', () => {
    isEditing = !isEditing;
    editableElements.forEach(el => {
      el.setAttribute('contenteditable', isEditing);
    });

    if (isEditing) {
      editToggle.textContent = '✅ บันทึกการแก้ไข';
      editToggle.classList.add('active');
    } else {
      editToggle.textContent = '✏️ โหมดแก้ไขข้อความ';
      editToggle.classList.remove('active');
    }
  });

  
  printBtn.addEventListener('click', () => {
    
    if (isEditing) {
      editToggle.click();
    }
    window.print();
  });
});