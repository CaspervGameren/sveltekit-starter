import { isCancel, select } from '@clack/prompts';
// import { $ } from 'bun'

type SetupConfig = {
    styling: 'tailwind' | 'scss';
    addons?: string[];
}

const action = await select({
    message: 'Choose your styling method',
    options: [
        { value: 'tailwind', label: 'TailwindCSS', hint: 'TailwindCSS ui Library' },
        { value: 'scss', label: 'SCSS', hint: 'SASS, your own styling using SCSS' },
    ],
});

// Styling
// Icon sets
// i18n options
// Lib: caspers-sveltekit-ui

if (isCancel(action)) {
    process.exit(0);
}

const config: SetupConfig = {
    styling: action
}

switch (config.styling) {
    case "tailwind":
        console.log("You installed tailwind!");
        // await $`bun add -D @tailwindcss`;
        break;
    case "scss":
        console.log("You installed SCSS!");
        // await $`bun add -D sass-embedded`;
        break;
    default:
        console.log("Please select an option..");
}