
import { writeFileSync } from "fs";
import { join } from "path";

const assets = [
    {
        url: "https://static.wixstatic.com/media/31d489_afed1096118940669b71e6bf9e944eae~mv2.png/v1/fill/w_170,h_76,al_c,lg_1,q_85,enc_avif,quality_auto/Logo%201.png",
        name: "logo.png"
    },
    {
        url: "https://static.wixstatic.com/media/c85ec7_b2ff0fffb74f4ba4a6c608632579cadf%7Emv2.png/v1/fit/w_2500,h_1330,al_c/c85ec7_b2ff0fffb74f4ba4a6c608632579cadf%7Emv2.png",
        name: "og_image.png"
    }
];

const downloadDir = join(process.cwd(), "public", "pinky_promise");

console.log(`Downloading assets to ${downloadDir}...`);

const run = async () => {
    for (const asset of assets) {
        try {
            const response = await fetch(asset.url);
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            writeFileSync(join(downloadDir, asset.name), buffer);
            console.log(`Saved ${asset.name}`);
        } catch (error) {
            console.error(`Failed to download ${asset.name}:`, error);
        }
    }
    console.log("Done.");
};

run();
