/**
 * Cucumber.js Configuration
 * 
 * This configuration file sets up Cucumber to work with TypeScript,
 * defines output formats, and enables parallel execution.
 */

module.exports = {
    default: {
        // Require ts-node to enable TypeScript support
        requireModule: ['ts-node/register'],

        // Path to step definitions (TypeScript files)
        require: ['features/step_definitions/**/*.ts'],

        // Path to feature files
        paths: ['features/**/*.feature'],

        // Output formatters
        format: [
            'progress-bar',                                    // Progress bar in console
            'html:reports/cucumber-report.html',               // HTML report
            'json:reports/cucumber-report.json',               // JSON report for CI/CD
            'junit:reports/cucumber-report.xml'                // JUnit XML report
        ],

        // Format options
        formatOptions: {
            snippetInterface: 'async-await',                   // Use async/await in step snippets
            colorsEnabled: true                                // Enable colors in console output
        },

        // Parallel execution (can be overridden with --parallel flag)
        parallel: 1,                                         // Default: sequential execution

        // Publish results to Cucumber Reports (set to false for local development)
        publish: false,

        // Retry failed scenarios
        retry: 0,                                            // Number of retries for failed scenarios

        // Fail fast (stop on first failure)
        failFast: false,

        // Strict mode (fail if there are undefined or pending steps)
        strict: true,

        // Dry run (validate step definitions without executing them)
        dryRun: false
    },

    // Profile for parallel execution
    parallel: {
        requireModule: ['ts-node/register'],
        require: ['features/step_definitions/**/*.ts'],
        paths: ['features/**/*.feature'],
        format: [
            'progress-bar',
            'html:reports/cucumber-report.html',
            'json:reports/cucumber-report.json'
        ],
        formatOptions: {
            snippetInterface: 'async-await',
            colorsEnabled: true
        },
        parallel: 2,                                         // Run with 2 parallel workers
        publish: false,
        retry: 0,
        failFast: false,
        strict: true,
        dryRun: false
    },

    // Profile for CI/CD environments
    ci: {
        requireModule: ['ts-node/register'],
        require: ['features/step_definitions/**/*.ts'],
        paths: ['features/**/*.feature'],
        format: [
            'progress',
            'html:reports/cucumber-report.html',
            'json:reports/cucumber-report.json',
            'junit:reports/cucumber-report.xml'
        ],
        formatOptions: {
            snippetInterface: 'async-await',
            colorsEnabled: false
        },
        parallel: 2,
        publish: true,                                       // Publish to Cucumber Reports in CI
        retry: 1,                                            // Retry failed scenarios once in CI
        failFast: false,
        strict: true,
        dryRun: false
    }
};
