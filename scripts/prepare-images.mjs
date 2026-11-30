import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Provide the path to the generated source photograph.');
const output = resolve('public/images');
await mkdir(output, { recursive: true });
await sharp(source).resize(1200, 1200).webp({ quality: 85 }).toFile(resolve(output, 'mesa-diana.webp'));
await sharp(source).extract({ left: 45, top: 200, width: 560, height: 640 }).resize(720, 560, { fit: 'cover' }).webp({ quality: 85 }).toFile(resolve(output, 'jamones.webp'));
await sharp(source).extract({ left: 350, top: 610, width: 570, height: 570 }).resize(720, 560, { fit: 'cover' }).webp({ quality: 85 }).toFile(resolve(output, 'cremas.webp'));
await sharp(source).extract({ left: 650, top: 100, width: 580, height: 660 }).resize(720, 560, { fit: 'cover' }).webp({ quality: 85 }).toFile(resolve(output, 'embutidos.webp'));
console.log('Prepared four WebP images in public/images.');
