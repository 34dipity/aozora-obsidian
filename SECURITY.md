# Security policy

## Reporting a vulnerability

To report a vulnerability, email [security@yasunobu.dev](mailto:security@yasunobu.dev) with the subject `[aozora-obsidian security] <short summary>`.
You can also use [GitHub's private reporting form](https://github.com/34dipity/aozora-obsidian/security/advisories/new).
Keep vulnerability details out of public issues.

Examples include cross-site scripting in the preview, WebView sandbox escapes, and unsafe calls to `eval`.

## Response expectations

The maintainers acknowledge reports within **7 days**.

## Scope

The policy covers HTML escaping failures in the preview and privilege escalation in the plugin process through vault content.

For vulnerabilities in the parser, follow the [aozora security policy](https://github.com/34dipity/aozora/blob/main/SECURITY.md).
Report vulnerabilities in Obsidian to the Obsidian team.

## Supported versions

Until version 1.0, the maintainers support only the `main` branch.
