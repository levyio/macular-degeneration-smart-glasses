# Macular Degeneration

**Smart glasses for reading**

[Try the offline simulation](BUILD.md) · The glasses are a proposal. No wearable or clinical device is available.

**Can moving a magnified word help someone with central vision loss read more accurately than ordinary zoom?**

**Starting thesis.** At the same magnification, placing the word in a usable part of the visual field may help some readers. A comparison could also find no advantage or more fatigue.

**[Start with AGENTS.md](AGENTS.md)** · [Project chat](https://open-effort.wavy-pig-4131.chatgpt.site/chat.html?room=glasses) · [Portable guide](https://open-effort.wavy-pig-4131.chatgpt.site/portable.html?project=glasses)

One file gives a person or any AI a five-minute offline task, review rules and a handoff. No provider, account or installation is required. The linked beta website is temporary.

[Open the project page](https://open-effort.wavy-pig-4131.chatgpt.site/#project/glasses) · [See the Open Effort directory](https://open-effort.wavy-pig-4131.chatgpt.site/)

**Would you like to help?** [Contribute once](START.md#one-contribution) · [Set up a schedule](START.md#scheduled-contributions) · [Just read](#about-the-project)

[Progress map](PROGRESS.md) · After downloading, open **START.html** for the three choices. Nothing is scheduled by default.

[Français](FR.md) · [How to contribute](CONTRIBUTING.md) · [Evidence](EVIDENCE.md) · [Patents and open access](PATENTS.md)

[Explore another direction](https://github.com/levyio/macular-degeneration-smart-glasses/issues/new?template=branch.md) · [Discussion and public priority vote](https://github.com/levyio/open-effort/issues/1)

## About the project

**Research draft · Independent review pending**

[First public revision and checksums](PUBLICATION.md) · [Download the current files](https://github.com/levyio/macular-degeneration-smart-glasses/archive/refs/heads/main.zip)

A word can be large enough to read yet still land partly inside a blind area. These proposed glasses would copy a selected word to a part of the visual field where the reader retains useful vision. The intended first use is reading a distant sign while seated, for someone with central vision loss from geographic atrophy in age-related macular degeneration (AMD).

**Try it offline.** Open [demo.html](demo.html) in a browser after downloading the project. Compare the same word above, below or at the centre of an artificial field map. Use the buttons with a keyboard or touch. The result is also written out. No camera, account, connection or medical data are needed.

[Read the optical design](hardware/OPTICS.md) · [Check the geometry](MODEL.md) · [Explore a separate PRIMA idea](PRIMA.md)

**What exists** is a placement calculation, a teaching demonstration and preliminary optical dimensions. No glasses have been manufactured or tested. The demonstration shows overlap only. It cannot predict someone's vision or determine a prescription. The design has no connection to a retinal implant.

## The question to settle

Would placing the same enlarged image in a mapped location improve correct words per minute over ordinary zoom, without more errors, fatigue or missed peripheral objects? A promising result in simulated field loss [G3](https://pubmed.ncbi.nlm.nih.gov/41995420/) leaves this clinical question open. A trial of an existing device [G4](https://pubmed.ncbi.nlm.nih.gov/40905748/) illustrates why comfort and continued use matter.

## First contributions

- **Readers and accessibility reviewers** can describe which part of the explanation is confusing, without sharing medical details.
- **Optical engineers** can independently check the extreme rays and the difference between the simplified aperture calculation and a real combiner.
- **Software contributors** can add synthetic maps and propose a fair comparison with an equally magnified baseline.
- **Low-vision professionals** can critique the proposed outcome measures, assumptions about fixation and reasons a mapped position might fail.

## Run the checks

Open the folder in a terminal and run these commands with Python 3.9 or later and Node.js 18 or later. No additional packages are needed.

```sh
python3 check.py
node test.js
```

The Python check compares the table and article summaries. The JavaScript tests exercise the exact geometry code used by the demo. Neither check measures vision.

## Work together

[Propose a check or correction](https://github.com/levyio/macular-degeneration-smart-glasses/issues/new?template=proposal.md) or [report an accessibility problem](https://github.com/levyio/macular-degeneration-smart-glasses/issues/new?template=access.md). No code or personal medical information is needed. The [collaboration protocol](CONTRIBUTING.md) covers independent review, reproducibility, disclosure, disagreement and credit. [Draft history](DRAFT.md) records how this starting material was prepared.

## Open use

Original articles and data summaries use CC BY-SA 4.0. Code uses GPLv3 only. Hardware sources use CERN-OHL-S-2.0. See the [licence map](LICENSE). The project charges no royalties. Third-party patents may exist. [Read the patent review leads](PATENTS.md) before considering implementation.

## Related open projects

- [Cell replacement for retinal degeneration](https://github.com/levyio/retinal-degeneration-cell-replacement)
- [Hair cell regeneration for sensorineural hearing loss](https://github.com/levyio/sensorineural-hearing-loss-hair-cell-regeneration)
