// Interactive Demo Functionality
let currentStep = 1;
const totalSteps = 4;

const prevBtn = document.getElementById('prevStep');
const nextBtn = document.getElementById('nextStep');
const progressDots = document.querySelectorAll('.progress-dot');
const demoResults = document.getElementById('demoResults');

function updateDemoStep(step) {
    // Hide all steps
    document.querySelectorAll('.demo-step').forEach(el => {
        el.classList.remove('active');
    });
    
    // Show current step
    const currentStepEl = document.getElementById(`step${step}`);
    currentStepEl.classList.add('active');
    
    // Update progress dots
    progressDots.forEach(dot => {
        const dotStep = parseInt(dot.getAttribute('data-step'));
        if (dotStep === step) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Update button states
    prevBtn.disabled = step === 1;
    
    if (step === totalSteps) {
        nextBtn.textContent = 'Restart Demo';
        demoResults.style.display = 'block';
    } else {
        nextBtn.textContent = 'Next Step';
        demoResults.style.display = 'none';
    }
    
    currentStep = step;
}

prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
        updateDemoStep(currentStep - 1);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
        updateDemoStep(currentStep + 1);
    } else {
        // If on last step, restart the demo
        updateDemoStep(1);
    }
});

// Initialize demo
updateDemoStep(1);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
// Get Started button handlers
document.querySelectorAll('#nav-get-started-btn, #hero-get-started-btn, #cta-get-started-btn, .get-started-pricing').forEach(button => {
    button.addEventListener('click', function() {
        // Redirect to the Get Started page
        window.location.href = 'landing.html';
    });
});

// Request Demo button handlers
document.querySelectorAll('#request-demo-btn, #cta-request-demo-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Show the demo modal
        const modal = document.getElementById('demoModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    });
});

// Demo form submit → redirect to login page
document.getElementById('demoForm').addEventListener('submit', function(e) {
    e.preventDefault(); // prevent default form submission
    // Optionally, you can collect form data here
    // Redirect to login page
    window.location.href = 'login.html';
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Modal functionality
const demoModal = document.getElementById('demoModal');
const videoModal = document.getElementById('videoModal');
const closeBtns = document.querySelectorAll('.close-btn, .video-close-btn');
const demoForm = document.getElementById('demoForm');
const demoVideo = document.getElementById('demoVideo');

// Show demo modal
document.querySelectorAll('#requestDemoBtn, #ctaRequestDemoBtn').forEach(btn => {
    btn.addEventListener('click', () => {
        demoModal.classList.add('active');
    });
});

// Close modals
closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        demoModal.classList.remove('active');
        videoModal.classList.remove('active');
        demoVideo.pause();
    });
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === demoModal) {
        demoModal.classList.remove('active');
    }
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        demoVideo.pause();
    }
});

// Form submission
demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your demo request! We will contact you shortly.');
    demoModal.classList.remove('active');
    
    // In a real app, you would send form data to a server here
    // For now, we'll just reset the form
    demoForm.reset();
});

// Get Started buttons
document.querySelectorAll('#navGetStartedBtn, #navGetStartedBtnDesktop, #heroGetStartedBtn, #ctaGetStartedBtn, .get-started-pricing').forEach(btn => {
    btn.addEventListener('click', () => {
        // In a real app, this would redirect to a signup page
        alert('Redirecting to signup page...');
        // window.location.href = 'signup.html';
    });
});

// Heatmap functionality
const heatmapControls = document.querySelectorAll('.heatmap-controls button');
let heatmapChart, impactChart;

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Heatmap Chart
    const heatmapCtx = document.getElementById('heatmapChart').getContext('2d');
    
    // Sample data for different risk types
    const riskData = {
        enterprise: {
            labels: ['Financial', 'Operational', 'Strategic', 'Compliance', 'Reputational'],
            datasets: [{
                label: 'Risk Level',
                data: [65, 59, 80, 81, 56],
                backgroundColor: [
                    'rgba(46, 125, 50, 0.7)',
                    'rgba(76, 175, 80, 0.7)',
                    'rgba(105, 240, 174, 0.7)',
                    'rgba(129, 199, 132, 0.7)',
                    'rgba(200, 230, 201, 0.7)'
                ],
                borderColor: [
                    'rgb(46, 125, 50)',
                    'rgb(76, 175, 80)',
                    'rgb(105, 240, 174)',
                    'rgb(129, 199, 132)',
                    'rgb(200, 230, 201)'
                ],
                borderWidth: 1
            }]
        },
        cyber: {
            labels: ['Network', 'Application', 'Data', 'Endpoint', 'Cloud'],
            datasets: [{
                label: 'Risk Level',
                data: [72, 85, 63, 78, 69],
                backgroundColor: [
                    'rgba(46, 125, 50, 0.7)',
                    'rgba(76, 175, 80, 0.7)',
                    'rgba(105, 240, 174, 0.7)',
                    'rgba(129, 199, 132, 0.7)',
                    'rgba(200, 230, 201, 0.7)'
                ],
                borderColor: [
                    'rgb(46, 125, 50)',
                    'rgb(76, 175, 80)',
                    'rgb(105, 240, 174)',
                    'rgb(129, 199, 132)',
                    'rgb(200, 230, 201)'
                ],
                borderWidth: 1
            }]
        },
        compliance: {
            labels: ['GDPR', 'SOX', 'HIPAA', 'PCI DSS', 'ISO 27001'],
            datasets: [{
                label: 'Risk Level',
                data: [58, 76, 82, 67, 71],
                backgroundColor: [
                    'rgba(46, 125, 50, 0.7)',
                    'rgba(76, 175, 80, 0.7)',
                    'rgba(105, 240, 174, 0.7)',
                    'rgba(129, 199, 132, 0.7)',
                    'rgba(200, 230, 201, 0.7)'
                ],
                borderColor: [
                    'rgb(46, 125, 50)',
                    'rgb(76, 175, 80)',
                    'rgb(105, 240, 174)',
                    'rgb(129, 199, 132)',
                    'rgb(200, 230, 201)'
                ],
                borderWidth: 1
            }]
        }
    };
    
    // Create initial heatmap chart
    heatmapChart = new Chart(heatmapCtx, {
        type: 'bar',
        data: riskData.enterprise,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Risk Heatmap - Enterprise Risk',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Risk Level: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Risk Level (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Risk Categories'
                    }
                }
            }
        }
    });
    
    // Impact Chart
    const impactCtx = document.getElementById('impactChart').getContext('2d');
    impactChart = new Chart(impactCtx, {
        type: 'line',
        data: {
            labels: ['Before GRC Wisdom', '3 Months', '6 Months', '9 Months', '12 Months'],
            datasets: [{
                label: 'Compliance Efficiency',
                data: [40, 55, 70, 80, 90],
                borderColor: 'rgb(46, 125, 50)',
                backgroundColor: 'rgba(46, 125, 50, 0.1)',
                tension: 0.3,
                fill: true,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Efficiency (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Timeline'
                    }
                }
            }
        }
    });
    
    // Heatmap controls functionality
    heatmapControls.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            heatmapControls.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the data type
            const dataType = this.getAttribute('data-type');
            
            // Update chart data
            heatmapChart.data = riskData[dataType];
            
            // Update chart title based on button text
            const title = this.textContent;
            heatmapChart.options.plugins.title.text = `Risk Heatmap - ${title}`;
            
            // Update the chart
            heatmapChart.update();
        });
    });
});

// Landing Page Get Started buttons
const landingGetStartedBtns = [
  'navGetStartedBtn',
  'navGetStartedBtnDesktop',
  'heroGetStartedBtn',
  'ctaGetStartedBtn'
];

landingGetStartedBtns.forEach(id => {
  const btn = document.getElementById(id);
  if(btn){
    btn.addEventListener('click', () => {
      window.location.href = 'get-started.html'; // Landing se Get Started page
    });
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .solution-card, .pricing-card, .feature-bottom, .benefit-item').forEach(el => {
    observer.observe(el);
});

// Initialize with animations
window.addEventListener('load', () => {
    // Add initial animation classes
    document.querySelectorAll('.feature-card, .solution-card, .pricing-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});