
const generateData = (numPoints) => {
const data = [];
for (let i = 0; i < numPoints; i++) {

let rand = 0;
for (let j = 0; j < 6; j++) rand += Math.random();
const value = ((rand - 3) / 3) * 50 + 120; // Mean around 120
data.push(Math.round(value));
}

data[15] = 295;
data[42] = 42;
return data;
};

const dataset = generateData(60);


const calculateMean = (data) => data.reduce((a, b) => a + b, 0) / data.length;


const calculateStdDev = (data, mean) => {
const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / data.length;
return Math.sqrt(variance);
};

const mean = calculateMean(dataset);
const stdDev = calculateStdDev(dataset, mean);


let anomalyCount = 0;

const pointColors = dataset.map(val => {
const zScore = (val - mean) / stdDev;


if (Math.abs(zScore) > 2.5) {
anomalyCount++;
return '#f77f00'; 
}
return '#48cae4'; 
});


document.getElementById('total-val').textContent = dataset.length;
document.getElementById('mean-val').textContent = mean.toFixed(2);
document.getElementById('std-dev-val').textContent = stdDev.toFixed(2);
document.getElementById('anomaly-val').textContent = anomalyCount;


const ctx = document.getElementById('analyticsChart').getContext('2d');
const analyticsChart = new Chart(ctx, {
type: 'bar',
data: {
labels: dataset.map((_, index) => `T-${index + 1}`),
datasets: [{
label: 'Processing Time (ms)',
data: dataset,
backgroundColor: pointColors,
borderRadius: 4,
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: {
y: {
beginAtZero: true,
grid: { color: 'rgba(255, 255, 255, 0.05)' },
ticks: { color: '#8d99ae' }
},
x: {
grid: { display: false },
ticks: { color: '#8d99ae', maxTicksLimit: 12 }
}
},
plugins: {
legend: { display: false },
tooltip: {
callbacks: {

label: function(context) {
const val = context.raw;
const z = ((val - mean) / stdDev).toFixed(2);
return `Value: ${val} | Z-Score: ${z}`;
}
}
}
}
}
});

const navLinks = document.querySelectorAll('.nav-menu a');
const dashboardTitle = document.querySelector('.topbar h1');

navLinks.forEach(link => {
link.addEventListener('click', function(e) {
e.preventDefault(); 


document.querySelectorAll('.nav-menu li').forEach(li => li.classList.remove('active'));
this.parentElement.classList.add('active');

const newViewName = this.textContent;
dashboardTitle.textContent = newViewName;

const newData = generateData(60);
const newMean = calculateMean(newData);
const newStdDev = calculateStdDev(newData, newMean);

let newAnomalyCount = 0;
const newColors = newData.map(val => {
const zScore = (val - newMean) / newStdDev;
if (Math.abs(zScore) > 2.5) {
newAnomalyCount++;
return '#f77f00';
}
return '#48cae4';
});


document.getElementById('mean-val').textContent = newMean.toFixed(2);
document.getElementById('std-dev-val').textContent = newStdDev.toFixed(2);
document.getElementById('anomaly-val').textContent = newAnomalyCount;


analyticsChart.data.datasets[0].data = newData;
analyticsChart.data.datasets[0].backgroundColor = newColors;
analyticsChart.update(); 
});
});