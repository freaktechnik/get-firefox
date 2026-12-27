import * as mdu from "moz-download-url";
import fetch from "node-fetch";

class MDUContainer {
    static get type() {
        return "mdu";
    }

    constructor(spec, locale = "en-US") {
        if(typeof locale !== "string" || !locale.split("-").every((part) => /^[\da-z]+$/iu.test(part))) {
            throw new TypeError("Expected a Firefox locale such as en-US or fr");
        }
        this.locale = locale;
        this.platform = spec.platform;
        this.version = spec.version;
        this.product = spec.product;
    }

    async getFileURL() {
        return mdu.build(mdu[this.product][this.version], mdu.PLATFORMS[this.platform], this.locale);
    }

    async getFileName() {
        if(this.fetching) {
            return this.fetching;
        }

        this.fetching = this.#fetch();
        return this.fetching;
    }

    async getChecksums() {
        throw new Error("No checksums available");
    }

    async #fetch() {
        const url = await this.getFileURL(),
            response = await fetch(url, {
                method: "HEAD",
            });
        delete this.fetching;
        return response.url.split("/").pop();
    }
}

export default MDUContainer;
