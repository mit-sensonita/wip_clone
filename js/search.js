function showTab(event, tabName) {
            event.preventDefault();
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            event.currentTarget.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(panel => panel.style.display = 'none');
            document.getElementById(tabName).style.display = 'block';
        }