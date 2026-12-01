 function toggleMenu(event, btn) {
            event.stopPropagation();
            const menu = btn.nextElementSibling; // the .dropdown-menu right after .more-btn
            // Close all other open menus first
            document.querySelectorAll('.dropdown-menu.show').forEach(m => {
                if (m !== menu) m.classList.remove('show');
            });
            menu.classList.toggle('show');
        }

        // Click anywhere outside to close all menus
        window.addEventListener('click', function () {
            document.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
        });

        // ── Popup modal ──
        const popup = document.getElementById('wipPopup');
        document.getElementById('closeWip').addEventListener('click', () => popup.style.display = 'none');

        window.addEventListener('click', (e) => {
            if (e.target === popup) popup.style.display = 'none';
        });

        document.addEventListener('click', function (e) {
            if (e.target.tagName === 'IMG') {
                e.preventDefault();
                if (popup) popup.style.setProperty('display', 'flex', 'important');
            }
        });

        const moreBtn = document.querySelector('.more-btn');

        moreBtn.addEventListener('click', () => {
            moreBtn.classList.toggle('active');
        });