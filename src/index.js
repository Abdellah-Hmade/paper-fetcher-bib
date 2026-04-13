import { program } from 'commander';
import ora from 'ora';
import chalk from 'chalk';
import { parseBibtexFile } from './parser.js';
import { processReference } from './fetcher.js';

program
    .version('1.0.0')
    .description('Fetch PDF papers from a BibTeX file')
    .argument('<file>', 'Path to the BibTeX file')
    .action(async (file) => {
        console.log(chalk.cyan.bold('\n📚 Paper Fetcher CLI\n'));

        let references;
        try {
            references = parseBibtexFile(file);
            console.log(chalk.green(`✓ Successfully parsed ${references.length} references from ${file}\n`));
        } catch (error) {
            console.log(chalk.red(`✖ Error parsing BibTeX: ${error.message}`));
            process.exit(1);
        }

        let successCount = 0;

        for (const ref of references) {
            const citeKey = ref.citationKey || 'Unknown';
            const spinner = ora(`Processing: [${citeKey}]...`).start();

            try {
                const result = await processReference(ref);
                
                if (result.status === 'success') {
                    spinner.succeed(chalk.green(`[${citeKey}] Saved as ${result.filename} (via ${result.method})`));
                    successCount++;
                } else {
                    spinner.fail(chalk.yellow(`[${citeKey}] Could not find or download PDF. Skipping.`));
                }
            } catch (err) {
                spinner.fail(chalk.red(`[${citeKey}] Error occurred. Skipping.`));
            }
        }

        console.log(chalk.cyan.bold(`\n🎉 Done! Successfully downloaded ${successCount}/${references.length} papers.\n`));
    });

program.parse(process.argv);