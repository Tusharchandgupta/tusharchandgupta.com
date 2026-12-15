import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, CircuitBoard, Code2, Cpu, Download, Medal, Radio, ScanLine, Wrench } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SocialLinks } from '../components/home/Hero';

const skills = [
  { icon: Code2, title: 'Firmware & programming', tools: 'Embedded C, C++, Python, MATLAB, Verilog' },
  { icon: Cpu, title: 'Microcontrollers', tools: 'STM32, ESP32, ARM Cortex-M, PIC16, 8051' },
  { icon: CircuitBoard, title: 'Circuit & PCB design', tools: 'KiCad, Altium Designer, LTspice, Proteus, ANSYS HFSS, Simulink' },
  { icon: Radio, title: 'Communication', tools: 'UART, SPI, I²C, CAN, MQTT, RS232, RS485, USB, BLE, Wi-Fi, GSM' },
  { icon: ScanLine, title: 'Testing & validation', tools: 'Oscilloscope, logic analyzer, function generator, multimeter, soldering' },
  { icon: Wrench, title: 'Development tools', tools: 'Keil, STM32CubeIDE, MPLAB, PlatformIO, VS Code, Git, GitHub' },
];

export function Experience() {
  return <section id="experience" className="band">
    <div className="frame split">
      <div><h2>Experience</h2><p className="micro">June 2026 · 1 month</p></div>
      <div>
        <h3>Hitachi Energy India &amp; NIT Warangal</h3>
        <p className="subhead">Intern · AI-Powered Smart Energy Management &amp; Fault Detection</p>
        <p>I built an ESP32 system to track energy use in real time. I integrated four sensor modules to collect the voltage, current, and energy readings needed to balance three-phase loads and detect faults.</p>
        <Link className="text-link" to="/projects/ai-smart-energy-management">View internship project <ArrowUpRight size={17} /></Link>
      </div>
    </div>
  </section>;
}

export function Skills() {
  return <section id="skills" className="band">
    <div className="frame">
      <h2>Technical skills</h2>
      <div className="skill-grid">
        {skills.map(({ icon: Icon, title, tools }) => <div key={title}>
          <Icon size={25} className="mint" />
          <h3>{title}</h3><p>{tools}</p>
        </div>)}
      </div>
    </div>
  </section>;
}

export function About() {
  return <section id="about" className="band">
    <div className="frame split">
      <div>
        <h2>About me</h2>
        <a href={profile.resume} className="text-link" download><Download size={17}/> Download résumé</a>
      </div>
      <div>
        <h3>Electronics &amp; Communication Engineering</h3>
        <p className="subhead">B.Tech · IET, Bundelkhand University, Jhansi · 2023–2027</p>
        <p>I’m Tushar Chand Gupta, a final-year student from Gorakhpur, Uttar Pradesh. I work on both sides of an embedded system. I design the circuit that reads a signal, then write the code that acts on it. In my EV charging project, that starts with a tap of an RFID card.</p>
        <ul className="honors">
          <li><Award />Altium Education Global Scholar</li>
          <li><Medal />All India Rank 28 · AI-Powered FPGA Design &amp; Simulation Hackathon 2025</li>
        </ul>
        <details>
          <summary>Certifications &amp; training</summary>
          <p><b>Altium &amp; Renesas</b> · Altium Designer Essentials and Embedded Systems Design</p>
          <p><b>NPTEL</b> · Autotronics, embedded sensing and actuation, ARM embedded systems, and advanced C++</p>
          <p><b>NIELIT Calicut</b> · ARM-based SoC design, FPGA architecture and programming, and industrial electronic product design</p>
          <p><b>Further training</b> · PCB design, HFSS antennas, sensor development, advanced C, Verilog, EV battery management, and PLC/SCADA</p>
        </details>
      </div>
    </div>
  </section>;
}

export function AboutPage() {
  return <div className="portfolio">
    <div className="frame"><h1 className="page-heading">{profile.name}</h1><SocialLinks /></div>
    <About /><Experience /><Skills />
  </div>;
}
