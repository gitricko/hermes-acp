import * as path from 'path';
import Mocha from 'mocha';
import * as fs from 'fs';

export async function run(): Promise<void> {
    const mocha = new Mocha({
        ui: 'tdd',
        color: true,
        timeout: 10_000,
    });

    const testsRoot: string = path.resolve(__dirname, '.');

    // Discover all test files dynamically (no glob dependency needed)
    const files: string[] = fs.readdirSync(testsRoot).filter((f: string) => f.endsWith('.test.js'));

    for (const file of files) {
        mocha.addFile(path.resolve(testsRoot, file));
    }

    return new Promise<void>((resolve, reject) => {
        try {
            mocha.run((failures: number) => {
                if (failures > 0) {
                    reject(new Error(`${failures} test(s) failed.`));
                } else {
                    resolve();
                }
            });
        } catch (err) {
            reject(err);
        }
    });
}
