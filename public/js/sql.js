// ========== TALENT ==========

const postButton = document.getElementById("postBtn");
const skillInput = document.getElementById("skill");
const certificationInput = document.getElementById("certification");
const statusInput = document.getElementById("status");
const getAllButton = document.getElementById("getAllBtn");
const idInput = document.getElementById("id");
const getOneButton = document.getElementById("getOneBtn");

postButton.addEventListener('click', async function () {
    const data = {
        skill: skillInput.value,
        certification: certificationInput.value,
        status: statusInput.value
    };

    try {
        const response = await fetch('/talent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const message = await response.json();
        document.getElementById('postSqlResult').innerText = JSON.stringify(message);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postSqlResult').innerText = 'Error sending the form.';
    }
});

getAllButton.addEventListener('click', async function () {
    try {
        const response = await fetch('/talent');
        const data = await response.json();
        const list = document.getElementById('getAllResult');
        list.innerHTML = '';
        if (data.length === 0) { list.innerHTML = '<li>There is no info</li>'; return; }
        data.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = JSON.stringify(entry);
            list.appendChild(li);
        });
    } catch (error) {
        console.error('Error getting data:', error);
        document.getElementById('getAllResult').innerHTML = '<li>Error obtaining info.</li>';
    }
});

getOneButton.addEventListener('click', async function () {
    const id = idInput.value;
    try {
        const response = await fetch(`/talent/${id}`);
        const data = await response.json();
        const resultContainer = document.getElementById('getOneResult');
        resultContainer.innerHTML = '';
        if (!data || Object.keys(data).length === 0) { resultContainer.innerHTML = '<li>There is no info</li>'; return; }
        Object.entries(data).forEach(([key, value]) => {
            const li = document.createElement('li');
            li.textContent = `${key}: ${value}`;
            resultContainer.appendChild(li);
        });
    } catch (error) {
        console.error('Error getting data:', error);
        document.getElementById('getOneResult').innerHTML = '<li>Error</li>';
    }
});

// ========== JOB ==========

const postJobButton = document.getElementById("postJobBtn");
const jobNameInput = document.getElementById("jobName");
const jobOfferInput = document.getElementById("jobOffer");
const getAllJobButton = document.getElementById("getAllJobBtn");
const jobIdInput = document.getElementById("jobId");
const getOneJobButton = document.getElementById("getOneJobBtn");

postJobButton.addEventListener('click', async function () {
    const data = {
        name: jobNameInput.value,
        offer: jobOfferInput.value
    };

    try {
        const response = await fetch('/job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const message = await response.json();
        document.getElementById('postJobResult').innerText = JSON.stringify(message);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postJobResult').innerText = 'Error sending the form.';
    }
});

getAllJobButton.addEventListener('click', async function () {
    try {
        const response = await fetch('/job');
        const data = await response.json();
        const list = document.getElementById('getAllJobResult');
        list.innerHTML = '';
        if (data.length === 0) { list.innerHTML = '<li>There is no info</li>'; return; }
        data.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = JSON.stringify(entry);
            list.appendChild(li);
        });
    } catch (error) {
        console.error('Error getting data:', error);
        document.getElementById('getAllJobResult').innerHTML = '<li>Error obtaining info.</li>';
    }
});

getOneJobButton.addEventListener('click', async function () {
    const id = jobIdInput.value;
    try {
        const response = await fetch(`/job/${id}`);
        const data = await response.json();
        const resultContainer = document.getElementById('getOneJobResult');
        resultContainer.innerHTML = '';
        if (!data || Object.keys(data).length === 0) { resultContainer.innerHTML = '<li>There is no info</li>'; return; }
        Object.entries(data).forEach(([key, value]) => {
            const li = document.createElement('li');
            li.textContent = `${key}: ${value}`;
            resultContainer.appendChild(li);
        });
    } catch (error) {
        console.error('Error getting data:', error);
        document.getElementById('getOneJobResult').innerHTML = '<li>Error</li>';
    }
});
