import type { Article } from '../types';

export const guides: Article[] = [
  {
    "id": "guide-i2c-pull-up-resistor-calculation",
    "slug": "i2c-pull-up-resistor-calculation",
    "title": "How to choose I²C pull-up resistors for a 3.3 V bus",
    "category": "Embedded Systems",
    "excerpt": "A sensor works at 100 kHz, then starts missing acknowledgements at 400 kHz.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-iot.jpg",
    "tags": [
      "I2C",
      "Oscilloscope",
      "Resistors"
    ],
    "status": "published",
    "content": "A sensor works at 100 kHz, then starts missing acknowledgements at 400 kHz. Before changing the driver, check how long the data line takes to rise. On an open-drain bus the device pulls the line low, but a resistor charges the bus capacitance when the device releases it.\n\n## Find the two limits\n\nConsider a 3.3 V bus with an estimated 100 pF of capacitance. Suppose the weakest device guarantees a low output of 0.4 V at 3 mA. A smaller resistance demands more current. The lower bound is (3.3 − 0.4) / 0.003, or about 967 Ω.\n\nFor a 300 ns rise-time limit, the upper bound is 300 ns / (0.8473 × 100 pF), about 3.54 kΩ. The factor comes from timing an RC waveform between 30% and 70% of its final voltage. A scope set to 10–90% will report a different number.\n\n## Check the modules already fitted\n\nTwo breakout boards with 4.7 kΩ pull-ups on each line give an effective 2.35 kΩ per line. That predicts a rise of about 199 ns. Adding a third 2.2 kΩ pair would bring the result down to about 1.14 kΩ. Faster edges come at the cost of considerably more sink current.\n\n## Confirm it on the bench\n\nMeasure SDA and SCL separately at the far connector. Include the longest cable you expect to use. Check both the rise time and the voltage on a low bit. If the cable doubles the capacitance, the same 2.35 kΩ pair now predicts 398 ns. Reducing the clock speed is a useful diagnostic before changing the board.\n\nFor the derivation, see Texas Instruments’ I²C pull-up calculation note. https://www.ti.com/lit/an/slva689a/slva689a.pdf"
  },
  {
    "id": "guide-esp32-adc-voltage-calibration",
    "slug": "esp32-adc-voltage-calibration",
    "title": "ESP32 ADC calibration with a multimeter and three test points",
    "category": "Embedded Systems",
    "excerpt": "A stable ADC reading can still be wrong.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/hero-pcb.jpg",
    "tags": [
      "ESP32",
      "ADC",
      "Calibration"
    ],
    "status": "published",
    "content": "A stable ADC reading can still be wrong. If a dashboard always reports 1.57 V for a signal that measures 1.50 V, averaging more samples may give you a steadier version of the same error.\n\n## Start at the pin\n\nUse a stable low-voltage source within the documented input range of your chip and attenuation setting. Measure the voltage directly between the ADC pin and board ground. Logging the supply voltage instead can hide the effect of a divider or a loose jumper.\n\nRecord the chip variant, ADC channel, attenuation, raw counts and calibrated millivolts. Espressif provides calibration support for reference variation. Use the scheme supported by your device before applying any board-level correction.\n\n## Fit two points and reserve a third\n\nHere is a worked example with illustrative readings. A meter reads 500 mV when the firmware reports 520 mV. At 1500 mV the firmware reports 1560 mV. The slope is (1500 − 500) / (1560 − 520) = 0.96154. In this example the offset is zero.\n\nNow try an independent 1000 mV reference. If the firmware reports 1060 mV, the corrected result is about 1019 mV. That remaining 19 mV matters. A line fitted through two endpoints always looks perfect at those endpoints.\n\n## Decide what to change\n\nIf the middle error exceeds your target, collect more points and plot residual error against voltage. A curve suggests the linear correction is insufficient. A jump only when the radio transmits suggests a supply or grounding investigation. A constant ratio after an external divider points to its real resistor values.\n\nKeep the calibration data with the board revision. Recheck a second board before copying coefficients into every unit.\n\nEspressif’s calibration guide explains the driver options. https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/adc/adc_calibration.html"
  },
  {
    "id": "guide-uart-baud-rate-logic-analyzer",
    "slug": "uart-baud-rate-logic-analyzer",
    "title": "How to read UART baud rate from a logic analyzer trace",
    "category": "Embedded Systems",
    "excerpt": "An unreadable serial console can come from a wrong clock, mismatched framing or a signal that never reaches the receiver.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-fpga.jpg",
    "tags": [
      "UART",
      "Serial",
      "Debugging"
    ],
    "status": "published",
    "content": "An unreadable serial console can come from a wrong clock, mismatched framing or a signal that never reaches the receiver. A short repeating pattern makes those causes easier to separate.\n\n## Make every bit visible\n\nOn a low-voltage UART test setup, transmit the byte 0x55 repeatedly. Its alternating bits create regular edges. Sending the characters “55” produces two ASCII bytes, which gives a different waveform. Send the actual byte or type an uppercase U.\n\nCheck that the adapter and board use compatible logic levels and share a reference. A traditional RS-232 port uses different electrical signalling from a microcontroller UART.\n\n## Measure across several edges\n\nSuppose eight bit intervals occupy 69.44 microseconds. One bit takes 8.68 microseconds. Divide one million by 8.68 to get about 115,207 bits per second. The likely setting is 115200 baud. Count intervals between edges, since nine edge markers enclose eight intervals.\n\nWith eight data bits, one start bit, no parity and one stop bit, each character takes ten bit times. The ideal throughput is therefore 11,520 bytes per second. A 200-byte log every 10 ms needs 20,000 bytes per second and will eventually overflow or block even with perfect wiring.\n\n## Use the waveform to narrow the fault\n\nIf the bit time is roughly twice the intended value, check the peripheral clock and divisor. If timing looks correct but only the first byte works, inspect stop bits and gaps. If the transmitter pin looks good, capture the receiver pin too. A clean trace at one end does not prove that the other end sees the same levels.\n\nSave the capture alongside the firmware build and clock configuration. It gives you a useful reference the next time a clock-tree change breaks logging."
  },
  {
    "id": "guide-kicad-footprint-check-before-ordering",
    "slug": "kicad-footprint-check-before-ordering",
    "title": "KiCad footprint checks before ordering a PCB",
    "category": "PCB Design",
    "excerpt": "A board can pass electrical and design-rule checks while the connector faces the wrong edge.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-iot.jpg",
    "tags": [
      "KiCad",
      "Footprints",
      "PCB"
    ],
    "status": "published",
    "content": "A board can pass electrical and design-rule checks while the connector faces the wrong edge. The CAD tool knows which pads share a net. It cannot decide where your enclosure door opens.\n\n## Start with the exact order code\n\nTake a four-pin connector sold in vertical and right-angle versions. Both may share a 2.54 mm pitch. Only one may leave space for the plug. Save the drawing for the exact manufacturer part number and identify whether its view is from the mating face, component side or solder side.\n\nMark pin 1 on a printout. Trace one unmistakable signal from the schematic pin number to the footprint pad, then to the matching physical contact. Repeat for ground and power. This small exercise catches mirrored connectors that look perfectly symmetrical in a 3D preview.\n\n## Check size with a known distance\n\nPrint the board at 100% scale and turn off page fitting. Measure a reference on the print before trusting it. Across ten pins at 2.54 mm pitch there are nine intervals, giving 22.86 mm from the first centre to the last. A reading near 21.7 mm suggests the print has been reduced by about 5%.\n\nPlace the actual component on the print. Inspect locating pegs, latch clearance and the space needed for a cable bend. For a square through-hole pin, compare the diagonal with the finished hole diameter and allow for tolerances. A 0.64 mm square has a diagonal of about 0.91 mm before any clearance.\n\n## Review the manufacturing output\n\nOpen the exported copper, mask, outline and drill files together in a Gerber viewer. Confirm that mechanical holes are present and mounting slots have the intended shape. Add a pin-one mark that remains visible after assembly. Put the checked drawing and the exported files in the same revision folder so a later substitution triggers another review."
  },
  {
    "id": "guide-pcb-test-points-first-prototype",
    "slug": "pcb-test-points-first-prototype",
    "title": "Where to place PCB test points on a first prototype",
    "category": "PCB Design",
    "excerpt": "Imagine the first assembled board draws current but prints nothing on UART.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/hero-pcb.jpg",
    "tags": [
      "PCB",
      "Testing",
      "Prototyping"
    ],
    "status": "published",
    "content": "Imagine the first assembled board draws current but prints nothing on UART. Where can you put a probe without holding a sharp tip against a fine-pitch IC? That question is a practical way to plan test pads before routing.\n\n## Follow the startup sequence\n\nOn a simple 3.3 V sensor board, list the events that must happen in order. Input power reaches the regulator, the rail settles, reset releases, firmware starts, and the sensor responds. Assign at least one observable signal to each event.\n\nFor example, TP1 can expose the regulator input, TP2 the output, TP3 reset, TP4 the UART transmit line and TP5 and TP6 the two I²C lines. Add labelled ground points near the groups you plan to measure together. A ground point on the opposite side of the PCB is inconvenient and can add measurement error during fast transitions.\n\n## Design for the probe you own\n\nA pad that works with a spring-loaded production fixture may be awkward for a handheld probe. Check the probe tip diameter, nearby tall capacitors and the direction your hand approaches. Leave the copper exposed in the solder mask. Keep silkscreen labels clear of the contact area.\n\nAvoid long branches off sensitive high-speed traces. For a fast signal, decide whether an existing series component or a dedicated measurement connector is a better access point. Every pad and probe adds some loading.\n\n## Build a fault-isolation table\n\nWrite one line per test point with expected state, instrument and next check. If the rail is present but reset stays asserted, inspect reset circuitry before investigating serial settings. If reset releases and a startup message appears, move to sensor power and bus traffic.\n\nPrint the numbered board view alongside that table. It is far easier to pass a board to another engineer when both people use the same names for the same measurements."
  },
  {
    "id": "guide-voltage-divider-input-loading",
    "slug": "voltage-divider-input-loading",
    "title": "Why a voltage divider gives the wrong ADC reading",
    "category": "Embedded Systems",
    "excerpt": "Two equal resistors should halve a voltage.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-fpga.jpg",
    "tags": [
      "ADC",
      "Resistors",
      "Analog"
    ],
    "status": "published",
    "content": "Two equal resistors should halve a voltage. Yet a 3 V input can produce just 1 V at the midpoint of two perfectly good 100 kΩ resistors. The missing part of the calculation is the circuit attached to the midpoint.\n\n## Draw the third resistor\n\nSuppose the following circuit presents a 100 kΩ resistance to ground. It sits in parallel with the lower 100 kΩ resistor. Their combined resistance is 50 kΩ. The output becomes 3 × 50 / (100 + 50) = 1 V.\n\nA 10 MΩ meter connected to the original unloaded divider would read about 1.493 V. Both readings can be correct under different loads. Write down what was connected when each measurement was taken.\n\n## Choose a target error\n\nFor a symmetrical divider with two 100 kΩ resistors, the equivalent source resistance is 50 kΩ. A resistive load sees a fraction Rload / (Rload + 50 kΩ) of the ideal output. To keep loading error below 1%, the load must exceed 4.95 MΩ.\n\nChanging both resistors to 10 kΩ lowers the source resistance to 5 kΩ. It also raises the steady current from 15 µA to 150 µA at 3 V. That trade-off can dominate a sensor node’s sleep budget.\n\n## Account for sampling\n\nMany ADC inputs briefly charge an internal capacitor during acquisition. A simple fixed resistance model cannot predict every conversion error. Compare the first reading after a channel change with later readings, and try a longer acquisition interval if the device supports one.\n\nIf a longer interval fixes the reading, review the source impedance recommendation in the converter data sheet. A buffer or a different divider may be more reliable than discarding the first conversion. Confirm the final circuit at the highest sampling rate the application will actually use."
  },
  {
    "id": "guide-sensor-node-battery-life-duty-cycle",
    "slug": "sensor-node-battery-life-duty-cycle",
    "title": "Estimate sensor battery life from a current trace",
    "category": "Embedded Systems",
    "excerpt": "A sensor wakes for two seconds each minute.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-iot.jpg",
    "tags": [
      "IoT",
      "Power",
      "Battery"
    ],
    "status": "published",
    "content": "A sensor wakes for two seconds each minute. That sounds brief, but a radio drawing 120 mA during those two seconds can consume more energy than the rest of the minute combined. A useful estimate begins with time spent in each state.\n\n## Build a one-minute budget\n\nAssume a battery-side measurement of 120 mA for two seconds, 15 mA for three seconds while measuring, and 0.08 mA for the remaining 55 seconds. Multiply each current by its duration. The contributions are 240, 45 and 4.4 mA·s. Divide the sum by 60 seconds to obtain 4.82 mA on average.\n\nIf 1800 mAh is usable under these conditions, the arithmetic estimate is about 373 hours, or 15.5 days. This is a planning figure. Temperature, ageing, conversion losses and shutdown voltage can change usable capacity. Measuring at the battery avoids mixing currents taken at different rail voltages.\n\n## Compare two firmware changes\n\nHalving sleep current saves 2.2 mA·s per cycle. Cutting one second from radio time and sleeping instead saves almost 120 mA·s. In this example, shortening the connection is a better first experiment.\n\nNow consider the device at the edge of coverage. One additional two-second radio retry every fifth cycle adds roughly 0.8 mA to the long-term average. A strong lab network can hide this penalty.\n\n## Verify before publishing a runtime\n\nCapture several complete reporting intervals. Separate startup from steady operation, then repeat under weaker reception. Use a measurement setup that can handle both the peak current and the small sleep current without introducing enough voltage drop to reset the board.\n\nReport the observed cycle length, usable capacity assumption and retry frequency next to the estimate. Those three numbers make it possible for another person to reproduce the result."
  },
  {
    "id": "guide-button-debounce-state-machine",
    "slug": "button-debounce-state-machine",
    "title": "Button debounce without blocking the main loop",
    "category": "Embedded Systems",
    "excerpt": "A push button connected to a counter sometimes advances it twice.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/hero-pcb.jpg",
    "tags": [
      "Firmware",
      "GPIO",
      "Debounce"
    ],
    "status": "published",
    "content": "A push button connected to a counter sometimes advances it twice. Adding a delay may hide the symptom, but it also pauses anything else the loop needs to do. A better starting point is to separate the latest observation from the accepted switch state.\n\n## Keep three pieces of information\n\nStore the last candidate level, the time it first appeared and the accepted level. On every poll, compare the pin with the candidate. If they differ, replace the candidate and restart its timer. When the candidate has stayed unchanged long enough, accept it once.\n\nFor an active-low input with a pull-up, generate a press event only on the accepted high-to-low transition. A held button then produces one event. A release must also pass the stability check before another press can count.\n\n## Walk through a noisy press\n\nSuppose the level changes to low at 0 ms, high at 3 ms and low again at 5 ms. With a 15 ms stability interval, the earliest accepted press is at 20 ms. A poll every 4 ms can observe the edges later, so measured latency will also depend on the polling schedule.\n\nAt startup, initialise both states from a real pin reading. Decide explicitly whether a button already held at power-up should trigger an action. In a menu, waiting for a release is often the least surprising behaviour.\n\n## Test the timing boundary\n\nFeed the state machine a short pulse, a long hold, two deliberate presses and a noisy release. Log timestamps only for accepted transitions. Try values near the timer rollover too. For an unsigned millisecond counter, compare elapsed time using unsigned subtraction in the same width as the counter.\n\nThe 15 ms window here is an example. Capture the actual switch, try several units and choose the shortest interval that rejects the observed bounce with a reasonable margin."
  },
  {
    "id": "guide-fft-bin-spacing-sampling-rate",
    "slug": "fft-bin-spacing-sampling-rate",
    "title": "FFT bin spacing explained with a 1 kHz tone",
    "category": "Embedded Systems",
    "excerpt": "Two frequency plots can show different peak widths even when they come from the same tone.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-fpga.jpg",
    "tags": [
      "DSP",
      "FFT",
      "Sampling"
    ],
    "status": "published",
    "content": "Two frequency plots can show different peak widths even when they come from the same tone. Before blaming the source, check the duration of the recording and whether it contains a whole number of cycles.\n\n## Work backwards from the capture\n\nTake 1024 samples at 8000 samples per second. The record lasts 0.128 seconds and the spacing between FFT bins is 8000 / 1024 = 7.8125 Hz. A 1000 Hz sine wave completes 128 cycles in that interval. Its positive-frequency peak sits exactly at bin 128.\n\nChange the tone to 1003 Hz. It now completes 128.384 cycles. A rectangular window cuts the waveform at a different phase from where it began. Repeating that record creates a discontinuity, spreading energy into nearby bins. This is spectral leakage.\n\n## Choose the right experiment\n\nApply a Hann window and compare the sidelobes with the rectangular result. The Hann window reduces distant leakage while broadening the main lobe. If you are comparing amplitudes, account for the window’s coherent gain and use consistent one-sided scaling.\n\nNext, append zeros to reach 4096 points. The plotted frequency grid is now 1.953125 Hz apart, but the input still covers 128 ms. You have sampled the same spectrum more densely.\n\n## Collect more information\n\nRecord 4096 actual samples at the original rate instead. The capture now lasts 512 ms. This longer observation can help separate close, stable tones. The useful separation still depends on the window, relative amplitudes and noise.\n\nFor a lab comparison, keep the vertical scale fixed and save all three plots. Label the number of real samples, FFT length, sampling frequency and window separately. Those labels explain why two graphs with the same horizontal grid may have very different resolving power."
  },
  {
    "id": "guide-calculate-watt-hours-sampled-power",
    "slug": "calculate-watt-hours-sampled-power",
    "title": "Calculate watt-hours from irregular sensor readings",
    "category": "Embedded Systems",
    "excerpt": "A dashboard reports watts every few seconds.",
    "publishedAt": "2026-12-16",
    "readingTime": "2 min read",
    "author": "Tushar Chand Gupta",
    "coverImage": "/assets/images/project-iot.jpg",
    "tags": [
      "IoT",
      "Energy",
      "Data logging"
    ],
    "status": "published",
    "content": "A dashboard reports watts every few seconds. When Wi-Fi drops out, the readings arrive in clusters. Averaging the displayed values and multiplying by the session length gives every sample the same weight, even when the time between samples differs.\n\n## Decide what a sample means\n\nSuppose a low-voltage load draws 10 W at time zero, 30 W at 10 seconds and 20 W at 40 seconds. We want the energy up to 40 seconds. If each value describes a state that holds until the next change, the first interval contributes 10 × 10 = 100 watt-seconds. The second contributes 30 × 30 = 900 watt-seconds.\n\nThe total is 1000 / 3600 = 0.278 Wh. The reading at 40 seconds begins the next interval. It has no duration yet. The simple mean of all three values would give 20 W and an estimate of 0.222 Wh.\n\n## Try a different assumption\n\nIf the power varies smoothly and the readings are instantaneous samples, linear interpolation may fit better. Average the endpoints of each interval. The first contributes 200 watt-seconds and the second contributes 750. The trapezoidal estimate is 950 / 3600 = 0.264 Wh.\n\nNeither approach can recover an unobserved pulse. The choice depends on how the sensor reports data and what the load does between samples.\n\n## Keep a gap visible\n\nUse measurement timestamps from the device. Reject duplicate records, handle out-of-order arrivals and mark long gaps as unknown. If the meter maintains a cumulative energy register, compare readings across the gap after checking for resets or rollover.\n\nA useful dashboard shows the energy estimate alongside the fraction of time covered by valid measurements. A missing hour should be visible to the person deciding whether consumption really fell."
  }
];
