
    function toggleLeaveHistory() {
      const hiddenRows = document.querySelectorAll('.history-row.hidden');
      const seeMoreBtn = document.querySelector('.see-more-btn');
      
      if (hiddenRows.length > 0) {
        // Show all hidden rows
        hiddenRows.forEach(row => {
          row.classList.remove('hidden');
        });
        seeMoreBtn.textContent = 'See Less';
      } else {
        // Hide all rows except the first one
        const allRows = document.querySelectorAll('.history-row');
        allRows.forEach((row, index) => {
          if (index > 0) {
            row.classList.add('hidden');
          }
        });
        seeMoreBtn.textContent = 'See More';
      }
    }
    
    function printDocument() {
      // Show all rows before printing
      const allRows = document.querySelectorAll('.history-row');
      const seeMoreBtn = document.querySelector('.see-more-btn');
      const wasCollapsed = seeMoreBtn && seeMoreBtn.textContent === 'See More';
      
      // If collapsed, expand all rows for printing
      if (wasCollapsed) {
        allRows.forEach(row => {
          row.classList.remove('hidden');
        });
      }
      
      // Trigger print dialog
      window.print();
      
      // Restore original state after print dialog (if it was collapsed)
      if (wasCollapsed) {
        setTimeout(() => {
          allRows.forEach((row, index) => {
            if (index > 0) {
              row.classList.add('hidden');
            }
          });
        }, 1000);
      }
    }
    
    // Initialize: hide all rows except the first one
    document.addEventListener('DOMContentLoaded', function() {
      const allRows = document.querySelectorAll('.history-row');
      allRows.forEach((row, index) => {
        if (index > 0) {
          row.classList.add('hidden');
        }
      });
    });
 