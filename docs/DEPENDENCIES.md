# Dependency licence review

This review covers the npm lockfile on the licensing branch based on `a1c85ae`. It counts package paths, including nested copies and optional packages for other platforms. The root project is excluded. The licensing change adds only the root licence field to package metadata.

## Browser distribution

React 19.3.0, React DOM 19.3.0 and Scheduler 0.28.0 are the three production entries. Their installed MIT licence files are identical. Vite 6.4.4 also injects a module preload helper into the JavaScript bundle. [NOTICE.txt](../public/NOTICE.txt) includes the Meta and Vite core MIT notices and source links. Both HTML entry points link to it. Keep the notice with redistributed builds and make the corresponding MPL source available. A production deployment should retain the exact commit used to build it.

## All 258 locked entries

| Declared SPDX licence | Entries | Review                                                                                                           |
| --------------------- | ------: | ---------------------------------------------------------------------------------------------------------------- |
| MIT                   |     219 | Preserve copyright and permission notices. Includes the three production packages.                               |
| Apache-2.0            |      16 | Retain licence, applicable notices and change information when redistributing. Check upstream NOTICE files.      |
| ISC                   |      12 | Retain copyright and permission text.                                                                            |
| BSD-2-Clause          |       6 | Preserve copyright, conditions and disclaimer.                                                                   |
| BSD-3-Clause          |       2 | Same, with a non-endorsement clause.                                                                             |
| BlueOak-1.0.0         |       1 | Nested minimatch. Include its licence or permitted link when sharing.                                            |
| Python-2.0            |       1 | argparse. Preserve terms and notices, and document changes to distributed derivatives.                           |
| CC-BY-4.0             |       1 | caniuse-lite compatibility data. Preserve attribution, licence link and modification information if republished. |

No obvious licence conflict emerged for the current browser bundle. The other 255 entries are development or platform tooling. Tools and their bundled dependencies keep their own terms. Using a tool does not automatically apply its licence to application output. Recheck generated helpers, bundled assets and notices after upgrades or before shipping a development environment. The counts reflect declared metadata, not an audit of every upstream file or separately bundled dependency.

Reproduce the counts from the repository root with Node.js.

```sh
node -e "const rows=Object.entries(require('./package-lock.json').packages).filter(([path])=>path); console.table(Object.entries(Object.groupBy(rows,([,p])=>p.license)).map(([license,entries])=>({license,count:entries.length})))"
```

[External fonts, hosted services and research materials](LICENSING.md) are outside the npm inventory.
