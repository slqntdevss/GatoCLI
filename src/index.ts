#!/usr/bin/env node
import fs from "node:fs";
import path from "path";
import { execSync } from "node:child_process";

const args = process.argv.slice(2);

function parseArgs(argv: string[]): Record<string, string> {
	const options: Record<string, string> = {};
	for (let i = 0; i < argv.length; i++) {
		const match = argv[i].match(/^-(\w+)=(.+)$/);
		if (match) {
			const [, key, value] = match;
			options[key] = value;
		}
	}
	return options;
}

const cats = [
	`
₍^·.·^₎⟆
  `,
	`
 /\\_/\\
( • . • )
 > ^ <
  `,
	`
  ╱\\__
 (˚ˎ 。7
  |、˜〵
  じしˍ,)ノ
  `,
	`
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣤⣤⣄⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⣴⣿⠟⠛⠛⠛⠿⣿⣿⣿⣿⣶⣤⡀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣠⣴⣿⡟⠁⢀⣤⣀⠀⠀⠀⠀⠀⠀⠉⠻⣿⣦⠀⠀⠀⠀
⠀⠀⠀⠀⣾⡿⠿⠛⠁⣰⣿⣿⣿⡆⠀⠀⣴⣶⣶⠄⠀⢻⣿⡄⠀⠀⠀
⠀⠀⣾⡿⠁⠀⠀⠀⠀⠻⣿⣿⣿⠃⠀⣼⣿⣿⣿⠀⠀⠀⢿⣷⣄⠀⠀
⠀⣾⣿⠁⠀⣤⣶⡄⠀⠀⠈⠉⠁⠀⠀⠈⠛⠊⠁⠀⠀⠀⠀⠙⢿⣷⠀
⠀⣿⡇⠀⢸⣿⣿⡿⡆⠀⠀⣴⣶⣶⣴⣶⣄⠀⠀⢠⣶⣿⣦⠀⠀⣿⡇
⠀⣿⡇⠀⠀⠛⠙⠉⠀⣰⣿⣿⣿⣿⣿⣿⣿⣇⠀⣿⣿⣿⣿⠀⠀⣿⡇
⠀⣿⣇⠀⠀⠀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣷⣿⣷⡀⠀⠉⠉⠀⠀⣸⣿⠇
⠀⣿⣿⠀⠀⠀⠀⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⣻⡟⠘
⠀⢹⣿⠀⠀⠀⠀⠀⠉⠛⠉⠁⠉⠁⠙⠻⠿⠟⠀⠀⠀⠀⠀⣾⣿⠁⠀
⠀⠀⣿⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡏⠀⠀
⠀⠀⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⡇⠀⠀
⠀⠀⣻⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⡇⠀⠀
⠀⠀⢸⣿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⡇⠀⠀ 
  `,
];
const endings = [" ~nya!", " x3", " OwO", " UwU", " >:3", " :33", " boop~"];
const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
const punctuation =
	"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=.,/<>?";

function randomString(punc: boolean, length: number) {
	let string = "";

	for (let i = 0; i < length; i++) {
		string += punc
			? punctuation.charAt(Math.floor(Math.random() * punctuation.length))
			: chars[Math.floor(Math.random() * chars.length)];
	}

	return string;
}

function mbToBytes(size: number): number {
	return Math.floor(size * 1024 * 1024);
}

if (args.length > 0) {
	const settings = args.slice(1);
	const settingsObject: Record<string, string> = parseArgs(settings);
	switch (args[0]) {
		case "randomstring":
			let length: number = 8;
			let symbols: boolean = false;
			for (const setting in settingsObject) {
				const val = settingsObject[setting];
				for (const setting in settingsObject) {
					const val = settingsObject[setting];
					switch (setting) {
						case "length":
							length = parseInt(val);
							break;
						case "symbols":
							symbols = val === "true";
							break;
					}
				}
			}
			console.log(randomString(symbols, length));
			break;
		case "tsinit":
			let config: string = `{"compilerOptions": {"module": "NodeNext","moduleResolution": "NodeNext","target": "es2020","sourceMap": true,"outDir": "output","strict": true},"include": ["src/**/*"]}`;
			let packagesToInstall: Array<String> = ["@types/node"];

			for (const setting in settingsObject) {
				const val = settingsObject[setting];
				switch (setting) {
					case "packages":
						const packages = val
							.split(",")
							.map((pk) => pk.trim())
							.filter((p) => p.length);
						for (const pkg of packages) {
							packagesToInstall.push(pkg);
						}
						break;
				}
			}

			console.log(`selected packages: ${packagesToInstall}`);

			execSync("npm init -y", { stdio: "inherit" });
			console.log("initialized the npm project, installng typescript");
			execSync("npm install typescript --save-dev", { stdio: "inherit" });
			console.log("downloaded the typescript package");
			for (const pkg of packagesToInstall) {
				execSync(`npm install ${pkg}`, { stdio: "inherit" });
				console.log(`installed ${pkg}`);
			}

			fs.writeFileSync("tsconfig.json", config);
			console.log("made tsconfig.json");
			fs.mkdirSync("src", { recursive: true });
			console.log("made the src directory");
			fs.writeFileSync("src/index.ts", 'console.log("hello from gato cli!")');
			console.log("made index.ts");
			console.log("successfully initialized a new typescript project!");
			break;
		case "splitfile":
			try {
				let fileName: string = "";
				let size: number = mbToBytes(19.9);
				for (const setting in settingsObject) {
					const val = settingsObject[setting];
					switch (setting) {
						case "fileName":
							fileName = val;
							break;
						case "size":
							size = mbToBytes(parseFloat(val));
							break;
					}
				}
				const start = Date.now();
				if (fileName === "") {
					console.log(
						'fileName cannot be empty! Example: gatocli splitfile -fileName="bigfile.txt" -size=25'
					);
					break;
				}

				if (!fs.existsSync(fileName)) {
					console.error(`File not found: ${fileName}`);
					process.exit(1);
				}

				const fileSize = fs.statSync(fileName).size;
				console.log(`Found file size (in bytes): ${fileSize}`);

				const parts = Math.ceil(fileSize / size);
				console.log(`Splitting the file into ${parts} part(s).`);
				let bytesRead = 0;
				let currentPart = 1;
				let file = fs.openSync(fileName, "r");

				while (bytesRead < fileSize) {
					const remaining = fileSize - bytesRead;
					const chunkSize = Math.min(size, remaining);
					const buffer = Buffer.alloc(chunkSize);

					fs.readSync(file, buffer, 0, chunkSize, bytesRead);
					const output = `${fileName}.part${currentPart}`;
					fs.writeFileSync(output, buffer);

					bytesRead = bytesRead + chunkSize;
					console.log(`Part ${currentPart} done.`);
					currentPart++;
				}
				console.log(
					`Split ${
						Math.round((fileSize / 1024 / 1024) * 1000) / 1000
					}MB into ${parts} parts in ${(Date.now() - start) / 1000} seconds.`
				);
				fs.closeSync(file);
			} catch (err) {
				console.log(err);
				break;
			}
			break;
		case "meow":
			console.log(cats[Math.floor(Math.random() * cats.length)]);
			break;
		case "nyaify":
			let text: string = "";
			for (const setting in settingsObject) {
				const val = settingsObject[setting];
				switch (setting) {
					case "text":
						text = val;
						break;
				}
			}

			if (text === "") {
				console.log("text cant be empty silly!");
				break;
			}

			text = text
				.replace(/love/gi, "wuv")
				.replace(/r/gi, "w")
				.replace(/l/gi, "w")
				.replace(/\./g, "~");

			let words = text.split(" ");

			const numInsertions = Math.min(3, words.length - 1);
			let indices: number[] = [];
			while (indices.length < numInsertions) {
				let idx = Math.floor(Math.random() * (words.length - 1)) + 1;
				if (!indices.includes(idx)) indices.push(idx);
			}

			indices.sort((a, b) => b - a);

			for (let idx of indices) {
				const ending = endings[Math.floor(Math.random() * endings.length)];
				words.splice(idx, 0, ending);
			}

			text =
				words.join(" ") + endings[Math.floor(Math.random() * endings.length)];

			console.log(text);
			break;
		case "help":
			console.log(`
                    .____________________________________________.
                    |                                            |
                    |                   GatoCLI                  |
                    |               cutie cli tool               |
                    |                                            |
                    |____________________________________________|
                    '-------------------------------------------'
                    Usage: gatocli (command) (settings)
                    Example: gatocli randomstring -length=12 -symbols=false

                    Setting format:
                    -(name)=(value)

                    Commands:
                    randomstring (length) (symbols)
                    help
                    splitfile (fileName) (size)
                    meow
                    nyaify (text)
                    tsinit (packages)

            `);
			break;
	}
}
