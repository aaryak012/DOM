window.onload = () => {
    const results = [];

    // Test 1
    try {
        question1();
        const q1 = document.getElementById('q1-result');
        results.push({ id: 'q1', status: q1.innerText === "Hello World" });
    } catch (e) { results.push({ id: 'q1', status: false }); }

    // Test 2
    try {
        question2();
        const q2 = document.getElementById('q2-result');
        results.push({ id: 'q2', status: q2.style.backgroundColor === "lightblue" });
    } catch (e) { results.push({ id: 'q2', status: false }); }

    // Test 4 (Arrow Function)
    try {
        results.push({ id: 'q4', status: addNumbers() === 30 });
    } catch (e) { results.push({ id: 'q4', status: false }); }

    // Test 5 (Object)
    try {
        results.push({ id: 'q5', status: question5() === "John" });
    } catch (e) { results.push({ id: 'q5', status: false }); }

    // Display Results
    results.forEach(res => {
        const el = document.getElementById(`${res.id}-result`);
        if (el) {
            el.classList.add(res.status ? 'pass' : 'fail');
            el.innerHTML += `<br><strong>Status: ${res.status ? 'PASSED' : 'FAILED'}</strong>`;
        }
    });
};