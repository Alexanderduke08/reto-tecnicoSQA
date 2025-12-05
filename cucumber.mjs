export default {
    parallel: 2,
    format: ['html:cucumber-report.html'],
    paths: ['features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['features/step-definitions/**/*.ts', 'src/hooks/**/*.ts'],
    publishQuiet: true
};
