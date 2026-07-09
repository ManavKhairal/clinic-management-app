// app.js
document.addEventListener('DOMContentLoaded', () => {
    
    // System Clock Update
    const updateTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour12: false });
        const dateString = now.toISOString().split('T')[0];
        document.getElementById('current-time').textContent = `SYS.TIME: ${dateString} ${timeString}`;
    };
    setInterval(updateTime, 1000);
    updateTime();

    // Chart.js Default Config for Sci-Fi Theme
    Chart.defaults.color = '#94a3b8'; // slate-400
    Chart.defaults.font.family = "'JetBrains Mono', 'monospace'";
    
    // 1. Patient Trends Chart (Line Chart)
    const ctxTrends = document.getElementById('patientTrendsChart').getContext('2d');
    
    // Create gradient for line chart
    const gradientTrends = ctxTrends.createLinearGradient(0, 0, 0, 300);
    gradientTrends.addColorStop(0, 'rgba(0, 243, 255, 0.5)'); // Neon Cyan
    gradientTrends.addColorStop(1, 'rgba(0, 243, 255, 0.0)');

    new Chart(ctxTrends, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Patient Visits',
                data: [120, 150, 180, 170, 210, 250],
                borderColor: '#00f3ff', // Neon Cyan
                borderWidth: 2,
                backgroundColor: gradientTrends,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#0f172a',
                pointBorderColor: '#00f3ff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#00f3ff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#00f3ff',
                    bodyColor: '#fff',
                    borderColor: 'rgba(0, 243, 255, 0.3)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 243, 255, 0.1)',
                        drawBorder: false,
                    },
                    border: { display: false }
                },
                x: {
                    grid: {
                        display: false,
                    },
                    border: { display: false }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });

    // 2. Appointment Distribution Chart (Doughnut Chart)
    const ctxType = document.getElementById('appointmentTypeChart').getContext('2d');
    new Chart(ctxType, {
        type: 'doughnut',
        data: {
            labels: ['Consultation', 'Follow-up', 'Procedure', 'Emergency'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [
                    'rgba(0, 243, 255, 0.8)',   // Neon Cyan
                    'rgba(168, 85, 247, 0.8)',  // Purple
                    'rgba(59, 130, 246, 0.8)',  // Blue
                    'rgba(239, 68, 68, 0.8)'    // Red
                ],
                borderColor: '#0f172a', // Background color for spacing
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: 'rgba(0, 243, 255, 0.3)',
                    borderWidth: 1
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart',
                animateScale: true
            }
        }
    });

    // Add interactivity to nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => {
                nav.classList.remove('active', 'text-neon-cyan', 'bg-neon-cyan/10', 'border-neon-cyan/30');
                nav.classList.add('text-gray-400');
            });
            item.classList.add('active', 'text-neon-cyan', 'bg-neon-cyan/10', 'border-neon-cyan/30');
            item.classList.remove('text-gray-400');
        });
    });

    // Mobile Sidebar Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeSidebarBtn = document.getElementById('close-sidebar');
    const sidebar = document.getElementById('sidebar');
    const mobileOverlay = document.getElementById('mobile-overlay');

    const toggleSidebar = () => {
        const isClosed = sidebar.classList.contains('-translate-x-full');
        if (isClosed) {
            sidebar.classList.remove('-translate-x-full');
            mobileOverlay.classList.remove('hidden');
        } else {
            sidebar.classList.add('-translate-x-full');
            mobileOverlay.classList.add('hidden');
        }
    };

    if (mobileMenuBtn && closeSidebarBtn && mobileOverlay) {
        mobileMenuBtn.addEventListener('click', toggleSidebar);
        closeSidebarBtn.addEventListener('click', toggleSidebar);
        mobileOverlay.addEventListener('click', toggleSidebar);
    }

});
