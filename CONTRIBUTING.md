# Contributing to Giri OS & The Giri Kernel Initiative

Thank you for your interest in contributing to **Giri OS**! 

Giri OS is an independent operating system project. We are currently building on **Debian GNU/Linux** as a pragmatic, rock-solid foundation while pursuing our long-term engineering vision: the **Independent Giri Kernel Initiative** — designing and implementing an independent native kernel and system architecture to gradually reduce and eventually eliminate dependence on the Linux kernel.

Whether you are a kernel architect, systems programmer, driver author, or open-source enthusiast, your contributions are invaluable.

---

## 1. Project Architecture & Long-Term Roadmap

Giri OS evolves through five disciplined engineering stages:

* **Stage 1 — Linux-Based Giri OS (Current Release):** Stabilize and refine the current operating system on Debian 12 Bookworm (Linux 6.1 LTS), Giri Space desktop shell, and application runtimes.
* **Stage 2 — Kernel Research & Specifications:** Define kernel paradigms (hybrid/microkernel), processor targets (x86_64, AArch64, RISC-V), and formalize userspace-to-kernel ABI surface requirements.
* **Stage 3 — Giri Kernel Development:** Implement fundamental bare-metal subsystems: Multiboot2/UEFI bootstrap, physical/virtual memory management, CPU scheduler, and interrupt/system call handling.
* **Stage 4 — Native System Components:** Develop native device drivers (storage, USB, display, network), filesystem layers (VFS), IPC messaging, and native C standard libraries.
* **Stage 5 — Independent Giri OS:** Integrate the native kernel and userland subsystems into a fully independent operating system running without Linux dependencies.

---

## 2. Priority Contribution Areas

We actively prioritize contributions in four technical domains:

### A. Giri Kernel
* **Kernel Architecture & Design:** Modular kernel design, microkernel/monolithic service partitioning, and formal interface definitions.
* **Boot Process:** UEFI and Multiboot2 compliant bootloader handoff, early GDT/IDT setup, and early serial debugging console.
* **Memory Management:** Physical frame allocators (bitmap/buddy system), virtual memory paging, page table manipulation, kernel heap allocators (slab/slub), and memory protection.
* **CPU Scheduling:** Preemptive multi-tasking, priority-based scheduling, thread control blocks (TCBs), and context switching.
* **Process & Thread Management:** Process lifecycles, address space isolation, synchronization primitives (spinlocks, mutexes, semaphores).
* **Interrupt & Exception Handling:** Programmable Interrupt Controller (PIC/APIC), interrupt service routines (ISRs), and CPU exception traps.
* **System Calls:** Fast system call dispatching (e.g., `syscall`/`sysret`, `svc`), parameter validation, and user/kernel privilege boundaries.
* **Kernel Debugging & Optimization:** Remote GDB debugging stubs, symbol demangling, stack traces, and deterministic regression testing.

### B. Hardware and Drivers
* **Hardware Detection & Bus Discovery:** ACPI table parsing, PCI/PCIe bus scanning, device tree parsing, and resource allocation.
* **CPU & Motherboard Support:** SMP (Symmetric Multi-Processing), power management states (ACPI sleep/wake), and timer hardware (HPET, APIC timer, PIT).
* **Storage Controllers:** NVMe controller drivers, AHCI SATA drivers, and generic block storage device abstraction layers.
* **USB Subsystem:** xHCI host controller interfaces, USB hub enumeration, and USB device descriptors.
* **Keyboard & Mouse:** PS/2 controller, USB HID keyboard/mouse protocol drivers, and unified input event dispatching.
* **Display & Graphics:** Framebuffer initialization (UEFI GOP, VESA), GPU register configuration, and memory-mapped graphics rendering.
* **Networking:** Intel e1000/e1000e, Realtek RTL8139/RTL8169, and virtio-net Ethernet drivers.
* **Audio:** Intel High Definition Audio (HDA) and AC'97 sound controller drivers.

### C. Core System Development
* **Filesystem Architecture:** Virtual File System (VFS) abstraction, ramfs/initramfs, and modern resilient read/write filesystem implementations.
* **Native System Libraries:** Minimal, freestanding native C runtime library (libc), memory primitives (`memcpy`, `memset`), and string manipulation.
* **Inter-Process Communication (IPC):** Fast synchronous and asynchronous message passing, shared memory regions, and UNIX domain socket-compatible primitives.
* **Networking Stack:** Ethernet frame processing, ARP, IPv4/IPv6 packet handling, ICMP, UDP, and TCP state machine.
* **System Initialization:** PID 1 native init system, service supervision, runlevel/target coordination, and daemon management.
* **Security Architecture:** Capability-based access control, ring isolation, memory canary enforcement, and user privilege separation.
* **Native System Services:** Logging daemons, device event monitors, timekeeping (NTP), and configuration management.

### D. Toolchain and Research
* **Compiler & Linker Infrastructure:** GCC and Clang cross-compilation toolchains (`x86_64-elf-gcc`, `aarch64-elf-gcc`), linker scripts, and ELF loader verification.
* **Assembly Programming:** Hand-crafted, processor-specific routines for bootstrapping, CPUID detection, and segment manipulation.
* **Rust Evaluation:** Researching and prototyping memory-safe systems modules, driver interfaces, and isolated subsystems.
* **Debugging & Emulation Rigs:** QEMU, Bochs, and VirtualBox automated testing benches with automated CI assertions.
* **Kernel Testing:** Unit testing frameworks for kernel data structures (trees, hash tables, ring buffers) that can run both in userspace test benches and under emulation.
* **Architecture Documentation:** Architectural Decision Records (ADRs), memory layout maps, and system call specifications.

---

## 3. Programming Language Roles & Policy

We adhere to clear, pragmatic language choices based on engineering suitability:

| Language | Primary Role | Technical Scope |
| :--- | :--- | :--- |
| **C** | Primary Foundation | Foundational kernel architecture, memory management, scheduling, hardware drivers, and low-level system call boundaries. |
| **Assembly** | Low-Level Bootstrap | Boot stage, CPU setup, context switching, interrupt vector dispatching, and processor-specific instructions. |
| **C++** | Native Services | Selected native system components, object-oriented device frameworks, and userland service daemons. |
| **Rust** | Targeted Evaluation | Memory-safe systems modules, network packet parsers, and isolated high-risk security components. |
| **Python** | Automation & Tools | Build systems, testing harnesses, automated kernel validation benches, image creation, and prototyping scripts. |
| **C#** | Higher-Level Tools | Optional high-level developer utilities, visual configuration panels, and cross-platform management applications. |

*Note: We do not force an immediate rewrite of existing Linux-based Giri OS components. Each component is evaluated strictly on its technical necessity, performance, and stability.*

---

## 4. How to Submit Contributions

1. **Find an Issue or Discuss an Architecture Proposal:** Check existing GitHub Issues or open a Discussion before embarking on major architectural changes.
2. **Fork the Repository:** Create a feature branch with a descriptive name (e.g., `feature/uefi-gop-framebuffer` or `kernel/pmm-bitmap`).
3. **Write Clean, Documented Code:** Ensure adherence to standard C formatting (Linux kernel style or LLVM style), include concise comments explaining *why* decisions were made, and verify your changes build without warnings (`-Wall -Wextra -Werror`).
4. **Test in Emulation:** Run your changes under QEMU or Bochs to verify stability and absence of regressions.
5. **Open a Pull Request:** Provide a clear summary of your changes, testing steps performed, and any architectural implications.

---

## 5. Community & Code of Conduct

Giri OS is committed to fostering an inclusive, welcoming, and collaborative engineering environment. We treat all contributors with respect, focus on constructive technical discourse, and prioritize software quality and engineering integrity.
