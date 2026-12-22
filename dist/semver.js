"use strict";
/**
 * Semantic versioning utilities
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseSemver = parseSemver;
exports.isSemver = isSemver;
exports.compareSemver = compareSemver;
exports.sortTagsBySemver = sortTagsBySemver;
/**
 * Match semver pattern: major.minor.patch[-prerelease][+build]
 */
const SEMVER_REGEX = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/;
/**
 * A bare two-part version (2026.2), read as patch 0. Only bare: a two-part
 * version with a name prefix (n8n@2.39) or a suffix (3.23-bae0df8a-ls3) is
 * often a moving or build tag, so those stay non-semver.
 */
const TWO_PART_REGEX = /^v?(\d+)\.(\d+)$/i;
/**
 * Characters that separate a name from its version in a namespaced tag.
 * Restricted to what git permits in a ref name, so ':' is absent.
 */
const PREFIX_SEPARATORS = '@/-_';
/**
 * Parse a bare version, tolerating only a leading 'v'
 */
function parseVersionCore(candidate) {
    const match = candidate.replace(/^v/i, '').match(SEMVER_REGEX);
    if (!match) {
        return null;
    }
    return {
        major: parseInt(match[1], 10),
        minor: parseInt(match[2], 10),
        patch: parseInt(match[3], 10),
        prerelease: match[4],
        build: match[5],
    };
}
/**
 * Parse semantic version from tag name
 * Supports formats like: v1.2.3, 1.2.3, v1.2.3-alpha, 1.2.3-beta.1, and bare 2026.2 (as 2026.2.0)
 *
 * Also handles namespaced tags, where the version carries a name prefix:
 * n8n@2.39.9, pkg/1.2.3, release-1.2.3. Monorepos and projects that tag from
 * a package name produce these, and treating them as non-semver is what makes
 * callers fall back to ordering by date -- which picks whichever release line
 * published most recently rather than the highest version.
 */
function parseSemver(tagName) {
    // A bare version wins outright, so '1.2.3-alpha' is never mistaken for a
    // prefix of 'alpha'.
    const direct = parseVersionCore(tagName);
    if (direct) {
        return direct;
    }
    const twoPart = tagName.match(TWO_PART_REGEX);
    if (twoPart) {
        return { major: parseInt(twoPart[1], 10), minor: parseInt(twoPart[2], 10), patch: 0 };
    }
    // Walk separators right-to-left so the longest prefix is tried first, but
    // keep going when the tail alone is not a version: 'foo-1.2.3-alpha' must
    // resolve to '1.2.3-alpha', not to 'alpha'.
    for (let i = tagName.length - 1; i > 0; i--) {
        if (!PREFIX_SEPARATORS.includes(tagName[i])) {
            continue;
        }
        const parsed = parseVersionCore(tagName.slice(i + 1));
        if (parsed) {
            return parsed;
        }
    }
    return null;
}
/**
 * Check if tag name follows semantic versioning
 */
function isSemver(tagName) {
    return parseSemver(tagName) !== null;
}
/**
 * Compare two semantic version tags
 * Returns: -1 if tag1 < tag2, 0 if tag1 === tag2, 1 if tag1 > tag2
 */
function compareSemver(tag1, tag2) {
    const semver1 = parseSemver(tag1);
    const semver2 = parseSemver(tag2);
    // If either is not semver, they're equal for comparison purposes
    if (!semver1 || !semver2) {
        return 0;
    }
    // Compare major version
    if (semver1.major !== semver2.major) {
        return semver1.major > semver2.major ? 1 : -1;
    }
    // Compare minor version
    if (semver1.minor !== semver2.minor) {
        return semver1.minor > semver2.minor ? 1 : -1;
    }
    // Compare patch version
    if (semver1.patch !== semver2.patch) {
        return semver1.patch > semver2.patch ? 1 : -1;
    }
    // Compare prerelease versions
    if (semver1.prerelease && semver2.prerelease) {
        // Both have prerelease, compare lexicographically
        if (semver1.prerelease < semver2.prerelease)
            return -1;
        if (semver1.prerelease > semver2.prerelease)
            return 1;
        return 0;
    }
    // Version without prerelease is greater than version with prerelease
    if (semver1.prerelease && !semver2.prerelease) {
        return -1;
    }
    if (!semver1.prerelease && semver2.prerelease) {
        return 1;
    }
    // Versions are equal
    return 0;
}
/**
 * Sort tags by semantic version (highest first)
 */
function sortTagsBySemver(tags) {
    return [...tags].sort((a, b) => {
        const comparison = compareSemver(b, a); // Reverse for descending order
        if (comparison !== 0) {
            return comparison;
        }
        // A floating tag (v2.2) reads the same as the release it points at
        // (v2.2.0); the full three-part tag must win so `latest` never resolves
        // to a moving tag.
        const aTwoPart = TWO_PART_REGEX.test(a);
        const bTwoPart = TWO_PART_REGEX.test(b);
        if (aTwoPart !== bTwoPart) {
            return aTwoPart ? 1 : -1;
        }
        // Otherwise maintain original order
        return 0;
    });
}
//# sourceMappingURL=semver.js.map