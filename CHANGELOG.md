# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-08-20

### Added

Start of changelog for project.

Prior to tracking changes, the initial version of this software
provides the following IDR design functionality:

- Compute sequence features and human/yeast IDRome z-scores
- Design one feature mimic at a time given:
  - Input sequence
  - IDRome
  - RNG seed (to generate random initial sequence)
- Design one feature knockout at a time given:
  - Input sequence
  - IDRome
  - Features which will be set to IDRome minimum

Prior to tracking changes, the initial version of this software
had the following documentation sections:

- Background concepts
- About these features

## [1.1.0] - 2026-11-15

### Added

Backend:
- Adjustable `target_len` parameter in feature mimic endpoint.

Frontend:
- Custom designed sequence length picker component, beside RNGPicker
- Percent identity between two different length sequences is not reported

## [1.2.0] - 2026-11-30

### Added

IDRome maximum and custom feature targets can now be used in feature
knockout designs. Old panel remains available via a switch at the
top of the div.