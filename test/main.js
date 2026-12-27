import test from 'ava';
import { getContainer } from '../index.js';

test('getContainer with non-default arch and branch', (t) => {
    const container = getContainer("beta", "linux", "x86");
    t.is(container.platform, "LINUX32");
    t.is(container.version, "LATEST_BETA");
});

const getLanguage = async (container) => {
    const url = new URL(await container.getFileURL());
    return url.searchParams.get("lang");
};

test("getContainer defaults to en-US", async (t) => {
    t.is(await getLanguage(getContainer("release", "linux")), "en-US");
});

test("getContainer selects the requested locale", async (t) => {
    t.is(await getLanguage(getContainer("beta", "linux", "x86", "fr")), "fr");
    t.is(await getLanguage(getContainer("release", "mac", "multi", "zh-CN")), "zh-CN");
});

test("getContainer rejects an invalid locale", (t) => {
    for(const locale of [
        "fr&os=win",
        "",
        "en--US",
    ]) {
        t.throws(() => getContainer("release", "linux", "x86_64", locale), {
            instanceOf: TypeError,
        });
    }
});

test("getContainer rejects locales for Taskcluster builds", (t) => {
    t.throws(() => getContainer("nightly", "android", "arm", "fr"), {
        message: /Locale selection/u,
    });
});
