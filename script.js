document.addEventListener('DOMContentLoaded', () => {
    const simulateBtn = document.getElementById('simulate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const codeInput = document.getElementById('code-input');
    const solutionContainer = document.getElementById('solution-container');

    simulateBtn.addEventListener('click', simulateBackpatching);
    clearBtn.addEventListener('click', () => {
        codeInput.value = '';
        solutionContainer.innerHTML = '<div class="empty-state"><p>Enter your switch-case code and click "Simulate" to see the backpatching steps.</p></div>';
    });

    function simulateBackpatching() {
        const code = codeInput.value.trim();
        if (!code) {
            alert('Please enter some code to simulate.');
            return;
        }

        // Basic parser variables
        let switchExpr = '';
        const cases = [];
        let hasDefault = false;
        let defaultBody = [];

        try {
            // Very simplified parsing approach using regex
            // 1. Extract Switch Expression
            const switchMatch = code.match(/switch\s*\(([^)]+)\)\s*\{/);
            if (!switchMatch) throw new Error("Could not find a valid 'switch (Expression) {' statement.");
            switchExpr = switchMatch[1].trim();

            // 2. Extract content inside switch block
            const blockContent = code.substring(code.indexOf('{') + 1, code.lastIndexOf('}')).trim();

            // 3. Split by 'case ' and 'default:'
            // This regex lookahead splits the string right before 'case' or 'default'
            const segments = blockContent.split(/(?=case\s)|(?=default\s*:)/);

            for (let segment of segments) {
                segment = segment.trim();
                if (!segment) continue;

                if (segment.startsWith('case')) {
                    const colonIdx = segment.indexOf(':');
                    if (colonIdx === -1) throw new Error("Invalid case format. Missing colon.");
                    
                    const caseValue = segment.substring(4, colonIdx).trim();
                    let bodyStr = segment.substring(colonIdx + 1).trim();
                    
                    let hasBreak = false;
                    if (bodyStr.includes('break;')) {
                        hasBreak = true;
                        bodyStr = bodyStr.replace('break;', '').trim();
                    }
                    
                    cases.push({
                        value: caseValue,
                        body: bodyStr,
                        hasBreak: hasBreak,
                        label: `L${cases.length + 1}`
                    });
                } else if (segment.startsWith('default')) {
                    hasDefault = true;
                    const colonIdx = segment.indexOf(':');
                    let bodyStr = segment.substring(colonIdx + 1).trim();
                    if (bodyStr.includes('break;')) {
                        bodyStr = bodyStr.replace('break;', '').trim();
                    }
                    cases.push({
                        value: 'default',
                        body: bodyStr,
                        hasBreak: false,
                        label: `L${cases.length + 1}`
                    });
                }
            }

            renderSimulationSteps(switchExpr, cases, hasDefault);

        } catch (error) {
            solutionContainer.innerHTML = `<div class="empty-state" style="color: red;">Error parsing code: ${error.message}</div>`;
        }
    }

    function renderSimulationSteps(expr, cases, hasDefault) {
        solutionContainer.innerHTML = ''; // Clear previous

        // Step 1: Evaluate Expression
        const step1 = createStepCard(
            'Step 1: Evaluate Switch Expression',
            `t1 = ${expr}`,
            'The compiler evaluates the switch expression into a temporary variable t1.'
        );
        solutionContainer.appendChild(step1);

        // Step 2: Generate Branch Tests (with blanks for backpatching)
        let step2Code = '';
        cases.forEach((c, index) => {
            if (c.value !== 'default') {
                step2Code += `if t1 == ${c.value} goto ___  /* testlist[${index}] to be backpatched */\n`;
            }
        });
        const defaultLabel = hasDefault ? cases.find(c => c.value === 'default').label : 'NEXT';
        step2Code += `goto ___  /* default jump to be backpatched */`;
        
        const step2 = createStepCard(
            'Step 2: Generate Conditional Jumps',
            step2Code,
            'Generate test branches. The target labels are currently unknown and put in a list to be <strong>backpatched</strong> later.'
        );
        solutionContainer.appendChild(step2);

        // Step 3: Generate Case Blocks
        let step3Code = '';
        cases.forEach((c) => {
            step3Code += `${c.label}:\n`;
            if (c.body) {
                const bodyLines = c.body.split(';').map(line => line.trim()).filter(line => line);
                bodyLines.forEach(line => {
                    step3Code += `    ${line}\n`;
                });
            }
            if (c.hasBreak) {
                step3Code += `    goto ___  /* break statement, nextlist to be backpatched */\n`;
            }
        });
        
        const step3 = createStepCard(
            'Step 3: Generate Body Blocks',
            step3Code,
            'Generate intermediate code for each block. Assign a label (L1, L2...) to start of each block. Break statements generate jumps to an unknown NEXT label.'
        );
        solutionContainer.appendChild(step3);

        // Step 4: Backpatching Process
        const nextLabel = 'NEXT';
        let step4Code = '';
        
        // Backpatched Tests
        cases.forEach((c) => {
            if (c.value !== 'default') {
                step4Code += `if t1 == ${c.value} <span class="highlight">goto ${c.label}</span>\n`;
            }
        });
        step4Code += `<span class="highlight">goto ${cases.find(c => c.value === 'default') ? cases.find(c => c.value === 'default').label : nextLabel}</span>\n\n`;

        // Backpatched Blocks
        cases.forEach((c) => {
            step4Code += `${c.label}:\n`;
            if (c.body) {
                const bodyLines = c.body.split(';').map(line => line.trim()).filter(line => line);
                bodyLines.forEach(line => {
                    step4Code += `    ${line}\n`;
                });
            }
            if (c.hasBreak) {
                step4Code += `    <span class="highlight">goto ${nextLabel}</span>\n`;
            }
        });
        step4Code += `\n${nextLabel}:`;

        const step4 = createStepCard(
            'Step 4: Perform Backpatching (Final IR)',
            step4Code,
            'The unknowns (___) are now backpatched. Test targets merge with their block labels. Break jumps merge with the NEXT label.'
        );
        solutionContainer.appendChild(step4);
    }

    function createStepCard(title, code, note) {
        const div = document.createElement('div');
        div.className = 'step';
        
        const h3 = document.createElement('h3');
        h3.textContent = title;
        div.appendChild(h3);
        
        const details = document.createElement('div');
        details.className = 'step-details';
        details.innerHTML = `<div class="ir-code">${code}</div>`;
        div.appendChild(details);

        if (note) {
            const noteDiv = document.createElement('div');
            noteDiv.className = 'backpatch-note';
            noteDiv.innerHTML = note;
            div.appendChild(noteDiv);
        }

        return div;
    }
});
