# Macular Degeneration

**Smart glasses for reading**

Try moving the same word around a blocked area on a screen. This is a geometry demonstration. It cannot predict how someone sees. The proposed glasses have yet to be built or tested.

## Try it in a minute

1. [Download the project ZIP](https://github.com/levyio/macular-degeneration-smart-glasses/archive/refs/heads/main.zip) and extract it. If you already have the project folder, skip this step.
2. Open **demo.html** from the extracted folder in a web browser with JavaScript enabled. The page works offline. You need no camera, account, installation or personal data.
3. Keep **Central and upper areas** selected. Choose **Centre**, then **Below**. Read the result below the picture each time.
4. Choose **Auto**. You should get “ARLES · Below · 3×. The whole word clears the margin.”

Both manual positions use the same zoom. The word overlaps a blocked area at the centre and clears the margin below. Only its position changed.

Use **Tab** to move between controls and **Enter** or **Space** to activate a button. The result appears as text and is announced through a live region. **Français** switches the labels and result to French.

If you see code, open the extracted file in a browser instead of the repository preview. If the controls do not respond, [read the four examples](MODEL.md#test-fixtures) without JavaScript.

## Check the other maps

Leave **Auto** selected and change **Example map**. Compare your screen or the written result with this table.

| Example map | Expected result |
| --- | --- |
| One central area | Above, 3× |
| Central and upper areas | Below, 3× |
| Larger central area | Above, 1× |
| Widest central area | Display off. Neither position fits even at 1×. |

If your result differs, note the map, button, language, expected result and actual result. You can [share a report](CONTRIBUTING.md) without providing personal or medical details.

## Optional software checks

From the project folder, run `node test.js` with Node.js 18 or later. It checks the demo's geometry and 32 control states in a simulated browser environment. It cannot confirm what a screen reader announces. Run `python3 check.py` with Python 3.9 or later to compare the seven evidence records with their written summaries. These checks cover software and document consistency only.

## What a future physical build would need

The [optical concept](hardware/OPTICS.md) contains preliminary estimates. No wearable build or clinical use is supported. Before anyone can reproduce a bench prototype, the project would need to publish and independently check the following materials together.

- A dated release with editable design files, drawings, software, version numbers and [reuse terms](LICENSE) for each part.
- A parts list with quantities, costs, alternatives and required tools.
- Illustrated assembly and calibration instructions for a bench model, including known failure modes and stop conditions.
- A reproducible test plan using a model eye, expected measurements, tolerances, actual results and an independent replication report.
- A record of unresolved risks, optical safety review, [third-party rights](PATENTS.md) and the precise limits of that release.

Reproducing a bench result would still leave the question of reading benefit open.
