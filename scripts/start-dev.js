import { spawn } from 'node:child_process';
import { createServer } from 'node:net';

const vite = process.platform === 'win32' ? 'vite.cmd' : 'vite';

function isPortAvailable(port) {
    return new Promise((resolve) => {
        const server = createServer();
        server.once('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                resolve(false);
                return;
            }
            console.error(`Cannot check port ${port}: ${error.message}`);
            process.exitCode = 1;
            resolve(null);
        });
        server.listen(port, 'localhost', () => server.close(() => resolve(true)));
    });
}

async function start() {
    const primaryAvailable = await isPortAvailable(3000);
    if (primaryAvailable === null) return;
    const port = primaryAvailable ? 3000 : 3001;
    const child = spawn(vite, ['--host', 'localhost', '--port', String(port), '--strictPort', '--open'], {
        stdio: 'inherit',
        shell: process.platform === 'win32',
    });

    child.on('error', (error) => {
        console.error(`Failed to start Vite: ${error.message}`);
        process.exitCode = 1;
    });

    child.on('exit', (code, signal) => {
        process.exitCode = signal ? 1 : (code ?? 1);
    });

    for (const signal of ['SIGINT', 'SIGTERM']) {
        process.once(signal, () => child.kill(signal));
    }
}

start();
