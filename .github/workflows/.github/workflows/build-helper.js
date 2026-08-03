const { spawn } = require('child_process');

const owner = process.argv[2] || 'user';
const repo = process.argv[3] || 'repo';

console.log(`Iniciando automação do Bubblewrap para o repositório: ${owner}/${repo}`);

const child = spawn('bubblewrap', ['init', '--manifest=http://127.0.0.1:8080/manifest.json'], {
    shell: true
});

let buffer = '';

child.stdout.on('data', (data) => {
    const chunk = data.toString();
    buffer += chunk;
    process.stdout.write(chunk);

    // Responde às perguntas dinamicamente assim que aparecem no buffer
    if (buffer.includes('Domain:')) {
        buffer = '';
        console.log(`\n-> Respondendo domínio: ${owner}.github.io`);
        child.stdin.write(`${owner}.github.io\n`);
    } else if (buffer.includes('URL path:')) {
        buffer = '';
        console.log(`\n-> Respondendo path: /${repo}/`);
        child.stdin.write(`/${repo}/\n`);
    } else if (buffer.includes('create a new key store?')) {
        buffer = '';
        console.log('\n-> Respondendo criar keystore: y');
        child.stdin.write('y\n');
    } else if (buffer.includes('password:') || buffer.includes('password (at least 6 characters):')) {
        buffer = '';
        console.log('\n-> Respondendo senha: mypassword');
        child.stdin.write('mypassword\n');
    } else if (buffer.includes('Common name (CN):')) {
        buffer = '';
        child.stdin.write('SmartCart\n');
    } else if (buffer.includes('Organization unit (OU):')) {
        buffer = '';
        child.stdin.write('App\n');
    } else if (buffer.includes('Organization (O):')) {
        buffer = '';
        child.stdin.write('SmartCart\n');
    } else if (buffer.includes('Country code (CC):')) {
        buffer = '';
        child.stdin.write('BR\n');
    } else if (buffer.includes('Horizon OS?')) {
        buffer = '';
        console.log('\n-> Respondendo Horizon OS: n');
        child.stdin.write('n\n');
    } else if (buffer.includes('geolocation?')) {
        buffer = '';
        console.log('\n-> Respondendo geolocalização: n');
        child.stdin.write('n\n');
    } else if (buffer.includes('? ') && buffer.includes('(') && (buffer.endsWith(' ') || buffer.endsWith(')'))) {
        // Envia Enter para aceitar o valor padrão em parênteses
        buffer = '';
        child.stdin.write('\n');
    }
});

child.stderr.on('data', (data) => {
    process.stderr.write(data.toString());
});

child.on('close', (code) => {
    console.log(`Bubblewrap finalizado com código: ${code}`);
    process.exit(code);
});
