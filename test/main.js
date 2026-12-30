import test from 'ava';
import { getContainer } from '../index.js';

test('getContainer with non-default arch and branch', (t) => {
    const container = getContainer("beta", "linux", "x86");
    t.is(container.platform, "LINUX32");
    t.is(container.version, "LATEST_BETA");
    t.is(container.locale, "en-US");
});

test('getContainer with a locale', async (t) => {
    const container = getContainer("release", "linux", "x86_64", "de");
    t.is(container.locale, "de");
    t.true((await container.getFileURL()).includes("lang=de"));
});
