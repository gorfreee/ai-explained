# 01 · Devices and computation

A computer in isolation: from physical components to useful computation. The same ideas apply to phones and servers, although packaging, power and peripherals differ.

| ID | Concept | Basic | Advanced | Prerequisites |
| --- | --- | --- | --- | --- |
| DEV-01 | Computer hardware | A computer combines processing, working memory, persistent storage, input/output devices and power. A phone integrates many of them into a system-on-chip and uses sensors and a battery. | A motherboard or SoC connects components through buses and interconnects; bandwidth, latency, heat and battery power constrain the design. | — |
| DEV-02 | Bits, bytes and encoding | Digital information is represented as bits (0 or 1). Eight bits make a byte; agreed encodings give bytes meaning as numbers, text, images or instructions. | Physical voltage ranges, charge states or other signals represent bits; Unicode/UTF-8, numeric encoding, byte order and compression determine interpretation. A character is not necessarily one byte. | DEV-01 |
| DEV-03 | Transistors and logic | Transistors act as controllable switches. Combined into gates and circuits, they perform operations on bits and can store state. | Combinational logic, flip-flops, clocks and CMOS implement arithmetic, registers and control; frequency alone does not determine performance. | DEV-02 |
| DEV-04 | CPU and instructions | A CPU executes instructions to move data, calculate and make decisions. It repeats these operations extremely quickly. | Instruction set architecture, registers, fetch/decode/execute, pipelines, multiple cores, cache and branch prediction connect compiled programs to execution. | DEV-03 |
| DEV-05 | Memory and storage | RAM holds the information being used right now; persistent storage (such as an SSD) retains files when power is removed. CPU caches keep frequently used data close. | DRAM refresh, SRAM caches, storage blocks, NAND flash, latency, throughput and memory hierarchy explain why capacity and speed are different. | DEV-02, DEV-04 |
| DEV-06 | Input, output and device interfaces | A mouse, touchscreen, keyboard, camera or network adapter converts real-world events or signals into data. A display or speaker converts data back into output. | Controllers, firmware, device protocols, interrupts, DMA and buffers let peripherals exchange data without a CPU handling every individual bit. | DEV-04, DEV-05 |
| DEV-07 | GPUs and accelerators | CPUs are general-purpose. GPUs and specialized accelerators efficiently perform many similar calculations in parallel, useful for graphics and AI. | Parallel kernels, matrix operations, VRAM and memory bandwidth matter; workloads can be compute-bound or memory-bound. Specialized NPUs/TPUs are alternative designs. | DEV-04, DEV-05 |
| DEV-08 | Performance and capacity | CPU, RAM, storage, network and power can each be the bottleneck. More of one resource does not necessarily make everything faster. | Distinguish throughput from latency, utilization from capacity, and sequential from parallel work; measure bottlenecks before optimizing. | DEV-05, DEV-07 |

**Outcome:** explain why more SSD space is not the same as more RAM; trace a button press or text byte through input, processing and output.

Related existing material: [AI-chat transcript](../../transcript.md) (hardware and input processing). Source starting points are in [existing project sources](../../../SOURCES.md).
