// The knowledge base. Its translations are in text/ru.ts and text/kk.ts, the ways to say each problem in scripts/phrases.ts.
// `npm run check-sources` opens every page and looks for every quote on it.

import type { PartId } from './robot.ts'
import type { Text } from './t.ts'

const DOCS = 'https://ftc-docs.firstinspires.org/en/latest/'
const REV = 'https://docs.revrobotics.com/duo-control/'
const TROUBLE = REV + 'troubleshooting-the-control-system/'
const TIPS = DOCS + 'tech_tips/tech-tips/'
const CONFIG = DOCS + 'hardware_and_software_configuration/configuring/'
const CODE = 'https://github.com/FIRST-Tech-Challenge/FtcRobotController/blob/master/FtcRobotController/src/main/java/org/firstinspires/ftc/robotcontroller/external/'
const FORUM = 'https://ftc-community.firstinspires.org/t/'
const JAVADOC = 'https://javadoc.io/static/org.firstinspires.ftc/'

/** `byEye`: the words are in a picture or a PDF, so the script cannot read them. Compared by eye on 2026-12-28. */
type SourceInfo = { name: string; url: string; official: boolean; byEye?: boolean }

export const SOURCES = {
  common: { name: 'FTC Docs, common issues', url: DOCS + 'control_system_troubleshooting/troubleshooting_common_issues/troubleshooting-common-issues.html', official: true },
  wireless: { name: 'FTC Docs, wireless trouble at events', url: DOCS + 'control_system_troubleshooting/troubleshooting_wireless_at_events/troubleshooting-wireless-at-events.html', official: true },
  static: { name: 'FTC Docs, managing static electricity', url: CONFIG + 'managing_esd/managing-esd.html', official: true },
  wiring: { name: 'FTC Docs, wiring guide', url: DOCS + 'robot_building/wiring_guide/wiring-guide.html', official: true },
  gamepads: { name: 'FTC Docs, gamepad practices', url: DOCS + 'robot_building/best_practices/gamepad.html', official: true },
  testHardware: { name: 'FTC Docs, Test Hardware', url: DOCS + 'utility_opmodes/test_hardware/test_hardware_utility.html', official: true },
  testGamepad: { name: 'FTC Docs, Test Gamepad', url: DOCS + 'utility_opmodes/test_gamepad/test_gamepad_utility.html', official: true },
  hubTips: { name: 'FTC Docs, hub port tips', url: TIPS + 'tech-tip-hub-tips/tech-tip-hub-tips.html', official: true },
  motorModes: { name: 'FTC Docs, motor modes', url: TIPS + 'tech-tip-motor-modes/tech-tip-motor-modes.html', official: true },
  sag: { name: 'FTC Docs, battery voltage sag', url: TIPS + 'tech-tip-battery-voltage-sag/tech-tip-battery-voltage-sag.html', official: true },
  batteryCare: { name: 'FTC Docs, battery care and fuses', url: TIPS + 'tech-tip-battery-care/tech-tip-battery-care.html', official: true },
  driverTips: { name: 'FTC Docs, Driver Hub tips', url: TIPS + 'tech-tip-driver-hub/tech-tip-driver-hub.html', official: true },
  webcam: { name: 'FTC Docs, external webcam', url: CONFIG + 'configuring_external_webcam/configuring-external-webcam.html', official: true },
  startUp: { name: 'FTC Docs, pairing the devices', url: DOCS + 'programming_resources/shared/configuring_android/Configuring-Your-Android-Devices.html', official: true },
  config: { name: 'FTC Docs, saving a configuration', url: CONFIG + 'saving_config/saving-config.html', official: true },
  opModes: { name: 'FTC Docs, creating an OpMode', url: DOCS + 'programming_resources/tutorial_specific/android_studio/creating_op_modes/Creating-and-Running-an-Op-Mode-(Android-Studio).html', official: true },
  blocks: { name: 'FTC Docs, managing OpModes in Blocks', url: DOCS + 'programming_resources/tutorial_specific/blocks/managing_opmodes/managing-opmodes.html', official: true },
  onBot: { name: 'FTC Docs, creating an OpMode in OnBot Java', url: DOCS + 'programming_resources/tutorial_specific/onbot_java/creating_op_modes/Creating-and-Running-an-Op-Mode-(OnBot-Java).html', official: true },
  appUpdate: { name: 'FTC Docs, updating the Robot Controller app', url: DOCS + 'ftc_sdk/updating/rc_app/Updating-the-RC-App.html', official: true },
  sample: { name: 'FTC software, sample program for mecanum wheels', url: CODE + 'samples/BasicOmniOpMode_Linear.java', official: true },
  testCode: { name: 'FTC software, source of Test Hardware', url: CODE + 'utilities/UtilityTestHardware.java', official: true },
  safety: { name: 'FIRST Safety Manual', url: 'https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf', official: true, byEye: true },
  revGeneral: { name: 'REV Robotics, troubleshooting', url: TROUBLE + 'troubleshooting-the-control-system', official: true },
  revControl: { name: 'REV Robotics, Control Hub', url: TROUBLE + 'control-hub-troubleshooting', official: true },
  revExpansion: { name: 'REV Robotics, Expansion Hub', url: TROUBLE + 'expansion-hub-troubleshooting', official: true },
  revDriver: { name: 'REV Robotics, Driver Hub', url: TROUBLE + 'driver-hub-troubleshooting', official: true },
  revDriverBattery: { name: 'REV Robotics, Driver Hub battery', url: TROUBLE + 'driver-hub-troubleshooting/driver-hub-battery-troubleshooting', official: true },
  revLights: { name: 'REV Robotics, status light codes', url: TROUBLE + 'led-blink-codes', official: true },
  revSpecs: { name: 'REV Robotics, Control Hub specifications', url: REV + 'control-system-overview/control-hub-basics', official: true },
  revPlug: { name: 'REV Robotics, power plug', url: REV + 'control-system-overview/cables-and-connectors/xt-30-power-cable', official: true },
  revWifi: { name: 'REV Robotics, Wi-Fi settings', url: REV + 'menu/control-hub-gs/updating-wifi-settings', official: true },
  revReset: { name: 'REV Robotics, Wi-Fi reset', url: REV + 'managing-the-control-system/ch-wifi', official: true },
  revLogs: { name: 'REV Robotics, log files', url: REV + 'managing-the-control-system/downloading-log-file', official: true },
  revEncoder: { name: 'REV Robotics, encoder basics', url: REV + 'hello-robot-blocks/part-3/using-encoder', official: true },
  revMecanum: { name: 'REV Robotics, mecanum wheels', url: 'https://docs.revrobotics.com/duo-build/mecanum-drivetrain-kit-mecanum-drivetrain/mecanum-wheel-setup-and-behavior', official: true },
  revMotors: { name: 'REV Robotics, motors', url: 'https://docs.revrobotics.com/duo-build/motion/motors', official: true },
  revServos: { name: 'REV Robotics, servos', url: 'https://docs.revrobotics.com/duo-build/motion/servos', official: true },
  revWiring: { name: 'REV Robotics, wiring diagram', url: REV + 'menu/control-hub-gs/wiring-diagram', official: true },
  revBattery: { name: 'REV Robotics, 12 V battery', url: TROUBLE + '12v-battery-best-practices-and-troubleshooting', official: true },
  revHello: { name: 'REV Robotics, testing parts', url: REV + 'hello-robot-blocks/part-1', official: true },
  revImu: { name: 'REV Robotics, IMU', url: REV + 'sensors/i2c/imu', official: true },
  mentor: { name: 'FIRST Tech Challenge Mentor Manual', url: 'https://info.firstinspires.org/hubfs/web/program/ftc/ftc-mentor-manual.pdf', official: true, byEye: true },
  chartBlue: { name: 'REV Robotics, solid blue flowchart', url: TROUBLE + 'control-hub-troubleshooting#status-led-is-solid-blue-for-longer-than-30-seconds', official: true, byEye: true },
  chartConnect: { name: 'REV Robotics, connection flowchart', url: TROUBLE + 'control-hub-troubleshooting#driver-hub-wont-connect', official: true, byEye: true },
  chartExpansion: { name: 'REV Robotics, Expansion Hub flowchart', url: TROUBLE + 'expansion-hub-troubleshooting#issues-connecting-control-hub-to-an-expansion-hub', official: true, byEye: true },
  forumBlinking: { name: 'FTC forum, "Control Hub Light Only Blinking Blue"', url: FORUM + 'control-hub-light-only-blinking-blue-after-around-20-seconds/345', official: false },
  forumBlue: { name: 'FTC forum, "Control Hub Trouble (Solid Blue Light)"', url: FORUM + 'control-hub-trouble-solid-blue-light-please-help/426', official: false },
  forumVoltage: { name: 'FTC forum, "Voltage drops during Chassis Run"', url: FORUM + 'voltage-drops-during-chassis-run/983', official: false },
  forumJerky: { name: 'FTC forum, "Robot is jerky on startup"', url: FORUM + 'robot-is-jerky-on-startup/479', official: false },
  forumFrozen: { name: 'FTC forum, "How to unstick a frozen Gobilda motor?"', url: FORUM + 'how-to-unstick-a-frozen-gobilda-motor/1177', official: false },
  forumExpansion: { name: 'FTC forum, "Expansion Hub Randomly Stops Responding"', url: FORUM + 'expansion-hub-randomly-stops-responding/833', official: false },
  forumImu: { name: 'FTC forum, "Losing IMU while driving"', url: FORUM + 'losing-imu-while-driving/470', official: false },
  forumRestarts: { name: 'FTC forum, "Control hubs disconnecting randomly"', url: FORUM + 'control-hubs-disconnecting-randomly/1230', official: false },
  wifiMonitor: { name: 'FTC Docs, monitoring the Wi-Fi connection', url: TIPS + 'tech-tip-wifi-monitoring/tech-tip-wifi-monitoring.html', official: true },
  hubDoc: { name: 'FTC software, reference of LynxModule', url: JAVADOC + 'Hardware/12.0.0/com/qualcomm/hardware/lynx/LynxModule.html', official: true },
  noise: { name: 'FTC Docs, electrical noise and static', url: TIPS + 'tech-tip-noise-and-static/tech-tip-noise-and-static.html', official: true },
  forumLag: { name: 'FTC forum, "Robot is lagging behind our controller inputs"', url: FORUM + 'robot-is-lagging-behind-our-controller-inputs/1331', official: false },
  bulkRead: { name: 'FTC software, sample program for bulk reads', url: CODE + 'samples/ConceptMotorBulkRead.java', official: true },
  gamepadDoc: { name: 'FTC software, reference of Gamepad', url: JAVADOC + 'RobotCore/12.0.0/com/qualcomm/robotcore/hardware/Gamepad.html', official: true },
  revFeedback: { name: 'REV Robotics, encoder feedback', url: REV + 'programming/using-encoder-feedback', official: true },
  forumServo: { name: 'FTC forum, "REV Control Hub Servo Port Compatibility"', url: FORUM + 'rev-control-hub-servo-port-compatibility/858', official: false },
  imuSample: { name: 'FTC software, sample program for the direction of the IMU', url: CODE + 'samples/ConceptExploringIMUOrientation.java', official: true },
  releaseNotes: { name: 'FTC software, release notes', url: 'https://github.com/FIRST-Tech-Challenge/FtcRobotController/blob/master/README.md', official: true },
  revBelts: { name: 'REV Robotics, timing belts and pulleys', url: 'https://docs.revrobotics.com/duo-build/motion/timing-belts-and-pulleys', official: true },
  revLine: { name: 'REV Robotics, constraining motion', url: 'https://docs.revrobotics.com/duo-build/building/constraining-motion', official: true },
  revLift: { name: 'REV Robotics, cascading lift', url: 'https://docs.revrobotics.com/duo-build/linear-motion-kit/three-stage-cascading-lift', official: true },
  revShafts: { name: 'REV Robotics, shafts and collars', url: 'https://docs.revrobotics.com/duo-build/motion/intro/shaft', official: true },
  revChain: { name: 'REV Robotics, chain tool', url: 'https://docs.revrobotics.com/duo-build/motion/sprockets-and-chain/chain-tool', official: true },
  gobildaSlide: { name: 'goBILDA, cable-driven Viper-Slide kit', url: 'https://www.gobilda.com/2-stage-viper-slide-kit-cable-driven-336mm-slides/', official: true },
  zeroPower: { name: 'FTC software, reference of ZeroPowerBehavior', url: JAVADOC + 'RobotCore/12.0.0/com/qualcomm/robotcore/hardware/DcMotor.ZeroPowerBehavior.html', official: true },
  runMode: { name: 'FTC software, reference of RunMode', url: JAVADOC + 'RobotCore/12.0.0/com/qualcomm/robotcore/hardware/DcMotor.RunMode.html', official: true },
  pinpoint: { name: 'FTC software, sample program for goBILDA Pinpoint', url: CODE + 'samples/SensorGoBildaPinpoint.java', official: true },
  revAuto: { name: 'REV Robotics, driving with encoders', url: REV + 'hello-robot-blocks/part-3/autonomous-navigation-blocks', official: true },
  gobildaPod: { name: 'goBILDA, odometry pod', url: 'https://www.gobilda.com/swingarm-odometry-pod-48mm-wheel/', official: true },
  gyroSample: { name: 'FTC software, sample program for driving with the IMU', url: CODE + 'samples/RobotAutoDriveByGyro_Linear.java', official: true },
  yearly: { name: 'FTC Docs, annual maintenance', url: TIPS + 'tech-tip-annual-maintenance/tech-tip-annual-maintenance.html', official: true },
  twoMotors: { name: 'FTC software, sample program for two motors', url: CODE + 'samples/BasicOpMode_Linear.java', official: true },
  twoCameras: { name: 'FTC Docs, two cameras at the same time', url: DOCS + 'apriltag/vision_portal/vision_multiportal/vision-multiportal.html', official: true },
  forumPs4: { name: 'FTC forum, "Ps4 controllers shutdown Driver Hub?"', url: FORUM + 'ps4-controllers-shutdown-driver-hub/483', official: false },
  forumStopServo: { name: 'FTC forum, "How to stop servos"', url: FORUM + 'how-to-stop-servos/1048', official: false },
} satisfies Record<string, SourceInfo>

export type Check = {
  /** The first sentence is what to do, the rest is how. */
  do: Text
  why?: Text
  /** Where to look on the hub, by the names in Hub.tsx. */
  at?: string[]
  /** Where to look on the gamepad, by the names in Gamepad.tsx. */
  pad?: string[]
  /** Where to look on the robot. Without any of the three the site shows the part that the problem belongs to. */
  part?: PartId
  /** No source means that it is our own suggestion. */
  source?: keyof typeof SOURCES
  quote?: string
  /** The page speaks about this, but the step itself is our conclusion from it. */
  ours?: true
  /** Hands go into the robot, so it must have no power. */
  off?: true
  /** Needs a laptop. */
  laptop?: true
  /** Replaces the Robot Controller app, and with it a program made in Android Studio. */
  erases?: true
  /** For teams that have already done the simple things. These come last, and "I know the basics" leads straight to them. */
  deep?: true
  /** Repairs nothing: it makes the robot safe or tells where to look. So its only answer is "Done, next check". */
  note?: true
  /** Only finds the cause. When the robot works again after it, the site asks what the cause was: that is what helps the next time. */
  looks?: true
  /** The check uses the program Test Hardware. The site then shows how to work with it. */
  test?: keyof typeof TEST
  /** Where to go on when the check shows something: an answer and an address after #/. */
  ways?: [answer: Text, to: string][]
  /** The answer is a color of the light, so the list of lights stands under the check. */
  lights?: true
}

const OPEN_TEST: Text = 'On the Driver Station open the menu, then Utility OpModes, then Test Hardware, and start it.'
/** How to work with the program Test Hardware. Written after its source, because the documentation only shows a picture of it. */
export const TEST = {
  motor: [
    'Put the robot on blocks, so that the wheels hang free.',
    OPEN_TEST,
    'Choose the motor with the D-pad, left or right.',
    'Keep your hands away. If two motors move the same mechanism, do not start one of them alone: the mechanism can break.',
    'Push the left stick a little and press the right bumper RB. The motor starts and keeps turning.',
    'To stop it, let go of the stick and press RB again, or press STOP.',
  ],
  servo: [
    OPEN_TEST,
    'Choose the servo with the D-pad, left or right.',
    'Keep your hands away. If two servos move the same mechanism, do not start one of them alone: the mechanism can break.',
    'Press the right bumper RB while the left stick stands in the middle. Then push the stick a little and press RB again.',
  ],
  sensor: [OPEN_TEST, 'Choose the device with the D-pad, left or right.'],
} satisfies Record<string, Text[]>

export type Problem = {
  id: string
  title: Text
  checks: Check[]
  related?: string[]
}

export const sourceOf = (of: Pick<Check, 'source'>): SourceInfo | undefined => (of.source ? SOURCES[of.source] : undefined)

/** How sure a check is. 'official': the page says it. 'based': our conclusion from an official page. 'forum' and 'own' are not verified. */
export const proof = (of: Pick<Check, 'source' | 'ours'>) => {
  const source = sourceOf(of)
  return !source ? 'own' : !source.official ? 'forum' : of.ours ? 'based' : 'official'
}

// Checks that several problems share.
const RESTART: Check = {
  do: 'Turn the robot off, wait 5 seconds and turn it on again.',
  part: 'switch',
  source: 'common',
  quote: 'power down the device for a minimum of 5 seconds before powering their Control or Expansion Hub back on again',
  ours: true,
}
const ACTIVE_CONFIG: Check = {
  do: 'On the main screen of the Driver Station, check that the right configuration is active.',
  why: 'The device must be in this configuration, on the port where it is plugged in.',
  part: 'driver',
  source: 'config',
  quote: 'Verify that the configuration file is the active configuration file on the main driver station screen.',
}
const PLUGS: Check = {
  do: 'With the robot on and no program running, wiggle each yellow power plug. The light on the hub must stay on.',
  why: 'If the light goes out, turn the robot off and try another power cable first.',
  at: ['battery'],
  source: 'wiring',
  quote: 'check to make sure that power is not disrupted when the ends of the power cables that connect through the XT30 connectors are jiggled',
  looks: true,
}
const PINS: Check = {
  do: 'Look into the yellow plugs (XT30) on the hub. One of them has metal pins, and each pin must have a thin gap in it. A plug that sits loose can have pressed pins even if you see a gap.',
  why: 'Pins pressed flat lose contact. REV shows how to open them with a thin blade. Leave that to a mentor: it is easy to bend them too far.',
  at: ['battery'],
  source: 'revControl',
  quote: 'The most common cause of a loose or wiggly XT30 port is compressed pins within the male XT30 connector on your Hub.',
  off: true,
}
const VOLTAGE: Check = {
  do: 'Run the robot and watch the voltage on the Driver Station. If it falls to 9 V or lower, the battery probably cannot keep up.',
  part: 'driver',
  source: 'revControl',
  quote: 'The voltage on the Driver Station showing 9 volts or lower when running code',
  looks: true,
}
const HARD_REBOOT: Check = {
  do: 'Hold the power button of the Driver Hub for at least 10 seconds, until its green light goes out. Then turn it on.',
  why: 'After sleep its Wi-Fi sometimes does not come back without this.',
  part: 'driver',
  source: 'revDriver',
  quote: 'If no networks are shown at all, you should reboot the Driver Hub.',
}
const BLUE_USB: Check = {
  do: 'Plug the camera and other USB devices into the blue USB 3.0 port, not into the USB 2.0 port.',
  at: ['usb3'],
  source: 'revGeneral',
  quote: "Using the USB 2.0 Port may cause ESD to affect your Control Hub's Wi-Fi Chip",
}
const PING: Check = {
  do: 'Look at the ping in the top right corner of the Driver Station. It should be less than 50 ms.',
  why: 'A high ping means a busy Wi-Fi channel or a program that keeps the robot too busy to answer.',
  part: 'driver',
  source: 'wireless',
  quote: 'ping times less than 50 msec, preferably around 5 msec',
  looks: true,
}
const I2C0: Check = {
  do: 'Look at I2C port 0. If a sensor is plugged in there, move it to port 1, 2 or 3 and change the configuration.',
  at: ['i2c 0'],
  source: 'hubTips',
  quote: 'can cause the IMU to stop communicating',
  off: true,
}
const UPDATE: Check = {
  do: 'Connect the hub to a laptop and update all of its software with the REV Hardware Client.',
  why: 'Use a USB-A to USB-C cable. A cable with USB-C on both ends does not work with the Control Hub.',
  at: ['usbc'],
  source: 'revControl',
  quote: 'Updating the Control Hub to the latest version of all the software is a first step to resolving this issue',
  laptop: true,
  erases: true,
}
const TEST_HARDWARE: Omit<Check, 'do'> = {
  why: 'This program comes with the FTC software since version 11.2.',
  source: 'testCode',
  quote: 'This OpMode helps test the hardware in your robot configuration so that you can isolate wiring and mechanical problems from software ones.',
}
const CHARGER: Text = 'Charge the battery outside the robot. Never plug the charger into a hub: it damages the hub, and in time the hub fails.'

export const PROBLEMS: Problem[] = [
  // Power
  {
    id: 'no-power',
    title: 'The robot has no power and the hub light is off',
    checks: [
      { do: 'Check that the main switch is on and the battery is plugged in. Then swap in a charged battery.', why: CHARGER, part: 'battery', source: 'revGeneral', quote: 'ensure batteries and phones are charged before a match', ours: true },
      { ...PLUGS, do: 'Push both yellow power plugs in all the way. If one is loose, try another power cable first.', why: undefined, quote: 'If you do find a loose connection, first try replacing the cable' },
      {
        do: 'Unplug the battery and open the fuse holder on its red cable. If the metal strip in the yellow fuse is broken, look for bare or crushed wires first. Then put in a new 20 A fuse.',
        why: 'A fuse blows because of a short circuit or because motors and servos together draw too much current. If the new one blows too, stop and get a mentor. Never take a fuse of more than 20 A: it protects the robot from fire.',
        part: 'battery',
        source: 'batteryCare',
        quote: 'Always make sure your main battery fuse is replaced with the proper fuse (20A for FIRST Tech Challenge)',
      },
      { do: 'Swap the power cable and then the main switch for ones that work, one at a time.', part: 'switch', source: 'revBattery', quote: 'Is the XT30 connector damaged or loose? Be sure to check all connections!', ours: true, off: true },
      { ...PINS, source: 'revPlug', quote: "If you are having issues with your robot not receiving power, your XT30 connector's pins may be compressed" },
      {
        do: 'Together with a mentor, measure the voltage with a multimeter: at the battery plug, after the main switch, at the yellow plug on the hub.',
        why: 'The fault is before the first place without 12 V. No voltage at the battery plug usually means a blown fuse. The two metal tips must never touch each other.',
        part: 'switch',
        source: 'batteryCare',
        quote: 'If you find that your battery’s voltage suddenly drops to zero (when tested using a battery tester or multimeter) it’s probably because you’ve blown your battery’s in-line fuse.',
        ours: true,
        looks: true,
      },
      {
        do: 'If a new fuse blows too, look for a short circuit together with a mentor. Unplug the battery and take the power cables and the main switch off the robot. Set the multimeter to continuity (the beep). On each cable hold one tip on the contact of the red wire and one on the contact of the black wire: it must not beep. Then hold the tips on the red contacts at both ends: it must beep, and the same for black. The switch must be ON for this. Replace a part that fails.',
        why: 'A beep between red and black means that the two wires touch inside: this blows the fuse. No beep from end to end means a broken wire or switch: then the hub gets no power, but the fuse stays whole. If all parts pass, the short is probably in a hub or in something plugged into it. Never do this test on the plug of the battery.',
        part: 'switch',
        source: 'revBattery',
        quote: 'If the fuse repeatedly breaks, check your robot for shorts in wiring',
        ours: true,
        off: true,
        deep: true,
      },
    ],
  },
  {
    id: 'brown-out',
    title: 'The robot slows down or disconnects when it drives or lifts',
    checks: [
      VOLTAGE,
      { do: 'Swap in a battery that is fully charged and no longer warm from the charger.', part: 'battery', source: 'sag', quote: 'Allowing the battery to cool down before use helps to ensure optimal performance.' },
      { do: 'Turn every wheel and mechanism by hand and look for one that is hard to move.', part: 'motor', source: 'sag', quote: 'more friction or less torque will cause the motors to consume larger amounts of current', ours: true, off: true, looks: true },
      { ...PLUGS, quote: 'Check tightness of XT30 connections.' },
      {
        do: 'Put the robot on blocks so that the wheels hang free, and drive again. If the voltage still drops by more than 1 V, look for a bad motor or a tight gearbox.',
        part: 'motor',
        source: 'forumVoltage',
        quote: 'if the voltage drops by more than 1 volt or so while powering the wheels then something is likely interfering with the wheel motion',
        looks: true,
      },
      {
        do: 'Show the current of every drive motor in telemetry. Put the robot on blocks, give all of them the same power, keep your hands away and compare the numbers. If one motor has a much higher number than the others, look there for a tight wheel, a bad gearbox or a damaged motor.',
        why: 'Current shows how hard a motor works. In Java declare the motor as DcMotorEx and read getCurrent(CurrentUnit.AMPS). Take these lines out afterwards, because every reading makes the loop a little slower.',
        part: 'motor',
        source: 'forumVoltage',
        quote: 'you can do "motor.getCurrent()" to determine how much current each motor is drawing. Again, this can point out if any single motor is an issue.',
        laptop: true,
        deep: true,
        looks: true,
      },
    ],
  },
  {
    id: 'blinking-orange',
    title: 'The hub light blinks orange',
    checks: [
      { do: 'Swap in a charged battery and watch the light. It stops blinking when the voltage is above 7 V.', why: CHARGER, part: 'battery', source: 'revLights', quote: 'This fault will clear when battery voltage is raised above 7V.' },
      { do: 'If the light blinks on the Expansion Hub, check the power cable from the Control Hub to its yellow port.', part: 'expansion', source: 'revLights', quote: 'the Expansion Hub is running on USB power only' },
      PLUGS,
      {
        do: 'If your robot has two hubs, show the voltage that each of them measures in telemetry, and drive hard. In Java take the hubs from hardwareMap.getAll(LynxModule.class) and read getInputVoltage(VoltageUnit.VOLTS). If both numbers fall together, look at the battery and the wires before the first hub. If only the Expansion Hub falls, replace the power cable between the hubs.',
        why: 'A cable with a bad contact can be good enough while the robot stands still and lose voltage when the motors draw current. getModuleAddress() tells the hubs apart: the Control Hub is number 173.',
        at: ['battery'],
        part: 'expansion',
        source: 'hubDoc',
        quote: 'double getInputVoltage(VoltageUnit unit) Returns the input (battery) voltage.',
        ours: true,
        laptop: true,
        deep: true,
        looks: true,
      },
    ],
  },
  {
    id: 'power-cut',
    title: 'The robot shuts off when something hits it',
    checks: [
      { do: 'Pull gently on the battery. It must not move in its holder or pull on its cable.', part: 'battery', source: 'wiring', quote: 'can tug on the battery connector and cause the robot to lose power' },
      PLUGS,
      { do: 'Look at the main switch. Another robot or a game piece must not be able to knock it.', part: 'switch', source: 'wiring', quote: 'the switch should be protected so that it cannot be turned off accidentally' },
      PINS,
      {
        do: 'Find the bad contact by tapping. Put the robot on blocks, turn it on and start no program. One person taps with the plastic handle of a screwdriver on the battery holder, the main switch and every yellow plug, one after the other. The other person watches the lights on both hubs. If both go out or start again with blue, the fault is probably between the battery and the first hub. If only the light of the Expansion Hub goes out, look at the power cable between the hubs. If you find glue on a plug, let a mentor repair the contact under it.',
        why: 'A plug can look tight and still lose contact for a moment when the robot is hit. Glue only hides this. The metal pins inside the plug need the repair.',
        at: ['battery', 'light'],
        part: 'switch',
        source: 'yearly',
        quote: 'These only hide an unstable connection between the metal contacts, which can lead to intermittent power loss under shock.',
        ours: true,
        deep: true,
        looks: true,
      },
    ],
    related: ['static'],
  },

  // Connection
  {
    id: 'solid-blue',
    title: 'The light on the Control Hub stays solid blue for more than 30 seconds',
    checks: [
      { ...RESTART, do: 'Turn the robot off, wait 5 seconds, turn it on and give it time to start.', at: ['light'] },
      { do: 'If you use Android Studio, build your code and install it again.', at: ['usbc'], source: 'chartBlue', quote: 'Try rebuilding the Robot Controller APK (or build your code).', laptop: true },
      UPDATE,
      { do: 'Install the Robot Controller app again with the REV Hardware Client, even if its version is current.', at: ['usbc'], source: 'chartBlue', quote: 'Push a re-installation of the current version of Robot Controller App onto the Control Hub.', laptop: true, erases: true },
      {
        do: 'If your code uses external libraries, connect a monitor and a mouse to the hub and look for a window that waits for an answer.',
        at: ['hdmi', 'usb2'],
        source: 'chartBlue',
        quote: 'Please check the Control Hub permissions: Plug the Control Hub into a monitor via HDMI. Plug a mouse into the Control Hub USB port. Check for Prompts',
      },
      {
        do: 'Delete the Robot Controller app, reset the hub to its factory settings and install the app again. Do it with a mentor.',
        why: 'This erases every program and configuration on the hub, so save them first. In the forum thread only this helped. Installing the app again did not.',
        at: ['usbc', 'hdmi'],
        source: 'forumBlue',
        quote: 'I ended up deleting the RC app, factory resetting it, deleting the RC app again then re-installing everything.',
        laptop: true,
      },
      {
        do: 'Copy the log file from the hub over the USB-C cable, because this needs no Wi-Fi. On a Windows laptop open the Control Hub, then Internal shared storage, and copy robotControllerLog.txt. Search near its end for FATAL EXCEPTION. The lines under it name the file that crashed the app.',
        why: 'The hub needs its 12 V battery for this. If a file of your team or a library that you added stands there, repair or remove it and install your code again. If there is no such line, keep the log and send it to REV before you reset anything.',
        at: ['usbc'],
        part: 'hub',
        source: 'revLogs',
        quote: 'Robot Controller, Wi-Fi, and Updater logs can be found on this level of the file hierarchy.',
        ours: true,
        laptop: true,
        note: true,
        deep: true,
      },
    ],
  },
  {
    id: 'blinking-blue',
    title: 'The light on the Control Hub keeps blinking blue',
    checks: [
      {
        do: 'Watch the light for 10 seconds. If it is green and blinks blue once every 5 seconds, the hub is healthy.',
        at: ['light'],
        source: 'startUp',
        quote: 'the light blinks blue every ~5 seconds to indicate that the Control Hub is healthy',
        ways: [['The hub is healthy, so look at another part', '']],
        looks: true,
      },
      { ...RESTART, do: 'Turn the robot off, wait 5 seconds, turn it on and give it 30 seconds to start.', at: ['light'] },
      {
        do: 'Unplug everything from the hub except the power and start it again.',
        at: ['battery'],
        source: 'forumBlinking',
        quote: 'after unplugging everything else, after you try different power inputs, and after making sure there aren’t broken connectors',
      },
      {
        ...UPDATE,
        why: 'In the forum thread the hub did not answer even to a laptop. That team decided that it was broken and wrote to REV.',
        source: 'forumBlinking',
        quote: 'I presume you’ve updated the unit’s firmware, OS, and the Robot Controller software?',
      },
    ],
    related: ['solid-blue', 'power-cut'],
  },
  {
    id: 'cannot-connect',
    title: 'The Driver Station cannot find or join the robot',
    checks: [
      { do: 'Look at the light on the Control Hub. It must be green before anything can connect.', at: ['light'], source: 'startUp', quote: 'The Control Hub is ready to pair with the Driver Station when the LED turns green.', lights: true, looks: true },
      HARD_REBOOT,
      { do: 'Disconnect every other Driver Hub and computer from the Wi-Fi of this robot.', part: 'driver', source: 'chartConnect', quote: 'Make sure no other Driver Hubs or computers are connected.' },
      { do: 'In the settings of the Driver Station, check that it is set to pair with a Control Hub.', part: 'driver', source: 'chartConnect', quote: 'Should be pairing to a "Control Hub"' },
      { do: 'If the list has other networks but not the network of your robot, type its name by hand.', part: 'driver', source: 'revControl', quote: 'try manually entering the Control Hub SSID' },
      { do: 'If you are at a school, ask whether its network blocks unknown Wi-Fi.', part: 'driver', source: 'revControl', quote: 'some school districts have security measures in place that block unauthorized Wi-Fi access points' },
      {
        do: 'If nobody knows the network name or the password, reset the Wi-Fi of the hub. Turn the robot off, hold the small button on the Control Hub, turn the robot on and let go when its light flashes in many colors.',
        why: 'It can take several minutes. Then the name begins with FTC- again, and the password is "password". Set your own again before a competition.',
        at: ['light'],
        source: 'revReset',
        quote: 'The Wi-Fi network name and password will be reset to their default values, and the Wi-Fi band will be set to 2.4 GHz.',
      },
      { do: 'Connect the hub to a laptop and check the network name and the password in the REV Hardware Client.', at: ['usbc'], source: 'chartConnect', quote: 'Check network name and password in REV Hardware Client (RHC)', laptop: true },
      { do: 'Update the Control Hub and the Driver Hub with the REV Hardware Client.', at: ['usbc'], source: 'chartConnect', quote: 'Checked that the Driver and Control Hub are up-to-date.', laptop: true, erases: true },
      {
        do: 'Open the Wi-Fi settings of the Driver Hub itself and turn Wi-Fi on. If the switch goes back to off by itself, even after you restarted the Driver Hub by holding its power button for 10 seconds, the Wi-Fi chip inside is probably broken. Take another Driver Hub and write to REV.',
        why: 'This damage is in the Driver Hub, so new settings or a reset of the robot cannot help. REV has a repair service for it.',
        part: 'driver',
        source: 'revDriver',
        quote: 'it is likely that your Driver Hub is experiencing a failure of the built-in Wi-Fi chip',
        deep: true,
      },
    ],
    related: ['solid-blue'],
  },
  {
    id: 'drops-out',
    title: 'The robot disconnects in the middle of a match',
    checks: [
      VOLTAGE,
      PING,
      BLUE_USB,
      { do: 'Look for metal plates between the hub and the drivers. Metal blocks the radio signal.', part: 'hub', source: 'wireless', quote: 'not being blocked or screened by large sheets or pieces of metal' },
      { do: 'Move the robot to a less busy Wi-Fi channel, best of all in the 5 GHz band. At an event, ask the FTA first.', part: 'driver', source: 'revWifi', quote: 'REV Robotics advises that during competition, teams utilize a 5 GHz channel for robot communication.' },
      {
        do: 'Next time it happens, look at the light on the Control Hub at once and count the seconds. If the light goes out or turns blue and the robot needs 30 to 45 seconds to come back, the hub or its app started again. If the light stays green, usually only the radio link broke.',
        why: 'A restart usually means a loose power cable, too little voltage or a crash of the app. A broken radio link with a green light means a weak signal, a busy channel or static electricity. The two need different repairs.',
        at: ['light'],
        part: 'hub',
        source: 'forumRestarts',
        quote: 'a robot controller reboot takes about 30-45 seconds, but a zapped Wi-Fi can possibly recover quicker though most often it does not at all',
        ours: true,
        note: true,
        deep: true,
      },
      {
        do: 'Tap the place with the ping and the channel at the top of the Driver Station. It now shows the signal strength in dBm. Drive to the far corner of the field and turn the robot to all four sides. If the number gets much worse on one side, for example from -60 to -80, something on that side of the robot blocks the signal.',
        why: 'The numbers are negative: -60 is very good, -70 is okay, below -80 the link is unusable. The antenna is behind the front of the Control Hub, where its name stands, so keep metal and the battery away from there. Do not trust the signal bars: on a Driver Hub they are not accurate.',
        part: 'driver',
        source: 'wifiMonitor',
        quote: 'Tap that area of the app, and the display will change and instead show the signal strength under the connected network name.',
        ours: true,
        deep: true,
        looks: true,
      },
    ],
    related: ['static', 'brown-out'],
  },
  {
    id: 'static',
    title: 'The robot stops or acts strangely after it touches a wall or another robot',
    checks: [
      {
        do: 'Restart the robot. If all works until the next hit, static electricity is a possible cause.',
        why: 'It can also be a broken hub: REV replaced the one of a team on the forum.',
        source: 'forumImu',
        quote: 'especially since it “comes back” after a reboot',
        note: true,
      },
      BLUE_USB,
      {
        do: 'Take a grounding strap that FIRST allows, never an ordinary wire. Connect a free yellow port of the hub to the metal frame with it.',
        why: 'An ordinary wire can short the battery. The rules allow the straps of REV, AndyMark and Swyft: Competition Manual, table 12-6.',
        at: ['battery'],
        source: 'static',
        quote: 'It is important that the grounding only be done using a FIRST-approved, commercially manufactured cable',
        off: true,
      },
      { do: 'Keep the bare metal of plugs and cables more than 10 mm away from the frame, or cover it with electrical tape.', source: 'static', quote: 'Electrical tape can be used to insulate exposed or poorly insulated metal.', off: true },
      { do: 'Snap ferrite chokes onto the USB, sensor, encoder and servo cables.', source: 'static', quote: 'Install snap-on ferrite chokes onto your signal cables' },
      {
        do: 'Check with a multimeter that the grounding strap really touches the frame. Unplug the battery. Set the multimeter to continuity (the beep) and hold one tip on the metal ring of the strap. Hold the other tip on different parts of the frame, each time on a spot where you have scratched the surface down to bare metal. No beep means that this part is not grounded.',
        why: 'Aluminium parts often have a clear layer that does not conduct electricity. Scrape it off under the ring and where the parts meet, or join the parts with a short wire. If you measure through the whole strap of REV, it shows about 470 ohm: this is normal, it has a resistor inside.',
        part: 'frame',
        source: 'noise',
        quote: 'use a multimeter to test the continuity between the ring terminal on the RGS to different places on the robot to determine if the static buildup will be mitigated by the RGS',
        off: true,
        deep: true,
        looks: true,
      },
    ],
    related: ['power-cut', 'imu'],
  },
  {
    id: 'late',
    title: 'The robot reacts late or keeps moving after you let go of the stick',
    checks: [
      PING,
      { do: 'Search the driving loop for a sleep() or a second loop inside it. The robot cannot read the gamepad while it waits there.', source: 'wireless', quote: 'it is blocked in a portion of an improperly written OpMode', ours: true },
      { do: 'Try the last working version of the program. If the robot is quick again, look at what has changed in the code since then.', source: 'mentor', quote: 'A copy of the last working version should always be available, in case of a broken program.', ours: true },
      { do: 'Look for two if statements that set the same motor. One of them can undo the other.', source: 'forumJerky', quote: 'more than one “if” statement that can possibly control the same piece of hardware' },
      {
        do: 'Show the time of one turn of the driving loop in the telemetry (the text on the Driver Station). Then switch off the lines that read I2C sensors (color, distance), one sensor at a time. If the time falls a lot after one of them, that sensor slows down the whole robot. Check its cable, and read it only once per loop or only when you need it.',
        why: 'The program looks at the gamepad only when the loop comes round again. Reading an I2C sensor takes long compared with other commands, so a bad sensor or one that is read too often makes every loop long. This was the cause in the forum thread.',
        at: ['i2c'],
        part: 'sensor',
        source: 'forumLag',
        quote: 'It is recommended to put a telemetry call at the beginning of your main loop that outputs the amount of time',
        laptop: true,
        deep: true,
        looks: true,
      },
      {
        do: 'Set BulkCachingMode.AUTO for every hub at the start of the program. The sample ConceptMotorBulkRead shows the lines. Then read each encoder only once per loop and keep the number in a variable, also for the telemetry. Compare the loop time before and after: it should be shorter.',
        why: 'Normally every reading of an encoder is a separate message to the hub. A bulk read brings all of them with one message. It does not help with I2C sensors. The software turns it off again at the start of each OpMode, so every program needs these lines.',
        part: 'hub',
        source: 'bulkRead',
        quote: 'it\'s very easy to use the bulk-read AUTO mode to streamline your cycle timing',
        laptop: true,
        deep: true,
      },
    ],
    related: ['drops-out'],
  },

  // Gamepad and Driver Hub
  {
    id: 'gamepad',
    title: 'The gamepad does nothing',
    checks: [
      { do: 'Hold START and press A for driver 1, or START and B for driver 2.', why: 'On a PlayStation gamepad use OPTIONS for START, the cross for A and the circle for B. The FTC software treats them as the same buttons.', pad: ['start', 'a', 'b'], source: 'common', quote: 'To designate a gamepad as driver #1, press the START button and the A (green) button' },
      { do: 'Unplug the gamepad and plug it in again, above all when the Driver Hub was asleep. Then press START and A again.', pad: ['start', 'a'], source: 'driverTips', quote: 'this requires you to unplug and replug the gamepads from the REV Driver Hub before you can use them again' },
      {
        do: 'Press the buttons in the program Test Gamepad. On the Driver Station open the menu, then Utility OpModes. It shows every button that arrives.',
        why: 'This program comes with the FTC software since version 11.2.',
        part: 'gamepad',
        source: 'testGamepad',
        quote: 'it will show you what the currently registered gamepad inputs are',
        ways: [['The buttons arrive, so look at the program', 'part/program']],
        looks: true,
      },
      {
        do: 'Press a button and look at the gamepad icon in the top right corner of the Driver Station.',
        why: 'Green means that the app gets the button. Orange, since version 12.0 of the FTC software, means that it does not know this gamepad and can mix up the buttons.',
        part: 'driver',
        source: 'common',
        quote: 'icon in the upper right-hand corner of the Driver Station main screen will be highlighted in green',
        looks: true,
      },
      { do: 'If the gamepad has its own battery, charge it.', part: 'gamepad', source: 'gamepads', quote: 'Some gamepads can disconnect from the Driver Station when below 50% charge' },
      { do: 'With a Logitech F310 and an SDK older than 9.1, set the switch on the bottom of the gamepad to X.', part: 'gamepad', source: 'common', quote: 'make sure the switch on the bottom of the gamepad is set to the "X" position' },
      {
        do: 'If a button works only sometimes, search the code for its WasPressed() method, for example aWasPressed(). Call it only once in a loop. If you need the answer in two places or in the telemetry, save it in a variable first and use the variable.',
        why: 'The method says true only for a press since its last call. So the first call takes the press away, and the second one gets false.',
        part: 'gamepad',
        source: 'gamepadDoc',
        quote: 'Checks if a was pressed since the last call of this method',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
  },
  {
    id: 'left-stick',
    title: 'The left stick does nothing, but the right one works',
    checks: [
      { do: 'Look for a green light next to the MODE button. If it is on, press MODE once.', pad: ['mode', 'left-stick', 'd-pad'], source: 'common', quote: 'the gamepad swaps the functionality of the D-pad with the left joystick' },
      {
        do: 'Move both sticks in the program Test Gamepad. First press START and A, then on the Driver Station open the menu and Utility OpModes. If only the numbers of the left stick stay the same, this stick is probably broken.',
        why: 'This program comes with the FTC software since version 11.2.',
        pad: ['left-stick', 'right-stick'],
        source: 'testGamepad',
        quote: 'it will show you what the currently registered gamepad inputs are',
        ours: true,
        ways: [['No number changes at all', 'fix/gamepad'], ['All numbers change, so look at the program', 'part/program']],
        looks: true,
      },
      { do: 'Try the other gamepad. If its left stick works, the first gamepad is probably broken. If not, look at the code.', part: 'gamepad' },
      {
        do: 'Look in the program at what the left stick controls. If gamepad1.left_stick_y goes only to the left motors and right_stick_y only to the right motors, this is tank drive. Then the gamepad can be fine and the left motors do not turn. Start the left motors one by one with the program Test Hardware.',
        why: 'In tank drive each stick moves only one side of the robot. So a loose cable on the left side can look exactly like a broken left stick.',
        part: 'motor',
        source: 'twoMotors',
        quote: 'Tank Mode uses one stick to control each wheel.',
        ours: true,
        laptop: true,
        deep: true,
        looks: true,
        test: 'motor',
      },
    ],
  },
  {
    id: 'drives-alone',
    title: 'The robot drives by itself',
    checks: [
      { do: 'Stop the OpMode. Unplug the gamepads and plug them in again without touching the sticks.', pad: ['left-stick', 'right-stick'], source: 'common', quote: 'reconnect the gamepads, making sure the joysticks are in their neutral position' },
      { do: 'If a gamepad came loose during the match, move both sticks around and let them go.', pad: ['left-stick', 'right-stick'], source: 'common', quote: 'have the user move the joysticks on the gamepad around briefly and then let them return to their neutral positions' },
      {
        do: 'Open the program Test Gamepad, press START and A, and let go of both sticks. Read the numbers after Left Joystick and Right Joystick. If one of them does not go back to 0.00, for example it stays at 0.06, the stick is worn (stick drift). Try another gamepad, or let the program ignore small numbers: if (Math.abs(x) < 0.1) x = 0;',
        why: 'The program gives even a very small number to the motors, so the robot can creep or turn slowly. If both sticks show 0.00 and the robot still drives, look at the program and not at the gamepad.',
        part: 'gamepad',
        source: 'testGamepad',
        quote: 'it will show you what the currently registered gamepad inputs are',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['moves-on-init', 'late', 'wont-stop'],
  },
  {
    id: 'driver-hub',
    title: 'The Driver Hub turns off by itself or does not charge',
    checks: [
      { do: 'Open the battery door. If the battery can move, put folded paper or tape at the end away from the metal contacts, so that it pushes the battery onto them.', why: 'Never cover the contacts.', source: 'revDriver', quote: 'use a small piece of folded paper or a few layers of tape to provide a more secure connection' },
      { do: 'Use the charger that came with the Driver Hub. If you do not have it, take a charger without Power Delivery (PD).', source: 'revDriver', quote: 'using the charger that was shipped with the Driver Hub is the simplest way to confirm that' },
      { do: 'Unplug the charger from the Driver Hub and plug it in again.', source: 'revDriver', quote: 'Unplugging and replugging in the charger from the Driver Hub may resolve some symptoms' },
      {
        do: 'If it does not turn on or charge at all, charge it for 5 minutes, unplug it for a moment and plug it in again. Repeat this 4 or 5 times.',
        why: 'Its battery can lock itself when it was empty for a long time. When the Driver Hub wakes up, leave it turned off on the charger for 8 hours.',
        source: 'revDriverBattery',
        quote: 'Typically, it takes 4-5 cycles of short charging to recover a Driver Hub from this lockout state.',
      },
      { do: 'Update the Driver Hub, then follow the steps of REV to recalibrate its battery.', source: 'revDriver', quote: 'Perform a Battery Recalibration' },
      {
        do: 'Find out whether the battery inside was swapped for a spare one. If it was, and the Driver Hub turns off although it still shows charge, calibrate the battery by the steps of REV. This takes at least 8 hours with the charger that came with it. Until then run the Driver Hub from a USB power bank in its USB-C port.',
        why: 'The Driver Hub remembers how its old battery behaves and applies this to the new one. So it reads the charge wrong and can turn off too early. Use a cable from USB-A to USB-C for the power bank.',
        part: 'driver',
        source: 'driverTips',
        quote: 'Unfortunately this often leads to the device misinterpreting the battery and shutting down before the battery has fully depleted',
        ours: true,
        deep: true,
      },
      {
        do: 'If the Driver Hub shuts off when you plug in a second PS4 gamepad, charge it and both gamepads fully before the match. Connect a USB power bank to its USB-C port while you drive. If it still shuts off, try each gamepad alone in each USB port. If it always happens with the same gamepad or port, do not use that one.',
        why: 'PS4 gamepads have their own battery and try to charge it from the Driver Hub, even when they are full. Two of them can take more than a weak battery can give.',
        part: 'driver',
        source: 'forumPs4',
        quote: 'PS4 controllers actually pull significant amounts of power from the Driver Hub battery as they attempt to charge themselves from the USB ports',
        deep: true,
      },
    ],
  },

  // Motors, servos, mechanisms
  {
    id: 'one-motor',
    title: 'One motor does not turn',
    checks: [
      { do: 'Start this motor with the program Test Hardware.', ...TEST_HARDWARE, test: 'motor', part: 'motor', ways: [['The motor turns there, so look at the program', 'part/program']], looks: true },
      ACTIVE_CONFIG,
      { do: 'Follow the cable of the motor and pull gently on each plug to find a loose one. Look for a wire caught between moving parts.', part: 'motor', source: 'revWiring', quote: 'Double-check your wiring with a smart tug before every practice and match to ensure all connections are secure.', ours: true, off: true },
      {
        source: 'revHello', quote: 'when testing a component there may be multiple points of failure such as the port, wire, program, or device itself', ours: true,
        do: 'Plug this motor, with its encoder plug too, into the port of a motor that works. Turn the robot on and start only this port with Test Hardware. If the motor still does not turn, the motor or its cable is bad.',
        why: 'If it turns now, look at the old port, the configuration or the code. Put the plugs back afterwards.',
        at: ['motor', 'encoder'],
        off: true,
        test: 'motor',
        looks: true,
      },
      { do: 'If the motor worked hard before it stopped, let the hub cool down and try again.', part: 'hub', source: 'revSpecs', quote: 'The outputs will self protect once they approach their thermal limit.', ours: true },
      { do: 'Turn the shaft of the motor by hand. If it does not turn, the shaft may be bent or the motor burnt inside.', part: 'motor', source: 'forumFrozen', quote: 'Bent motor shaft because I put too much load on the shaft itself.', off: true, looks: true },
      {
        do: 'Start the motor with Test Hardware and watch the number after Encoder and the shaft at the same time, hands away. If the number runs but the wheel or arm stands still, the motor turns inside and something after it slips: a set screw, a hub on the shaft or a broken gearbox. If the number and the shaft both stand still, the motor gets no power, is jammed or is broken.',
        why: 'In most FTC motors the encoder sits on the motor itself, before the gearbox. So the number shows whether the motor turns, even if nothing outside moves. The encoder cable of this motor must be plugged in, otherwise the number always stands still.',
        part: 'motor',
        source: 'revMotors',
        quote: 'set screws that can come loose or not be tightened sufficiently',
        ours: true,
        note: true,
        deep: true,
        test: 'motor',
      },
    ],
    related: ['no-motors', 'stuck', 'wrong-way'],
  },
  {
    id: 'no-motors',
    title: 'The robot is connected, but no motor turns',
    checks: [
      { do: 'Read the battery voltage on the Driver Station. If it is under 10 V, swap the battery.', part: 'driver', source: 'sag', quote: 'avoid letting your batteries drain below 10V steady-state, definitely never below 9V!', ours: true },
      {
        do: 'Start the motors one by one with the program Test Hardware.',
        ...TEST_HARDWARE,
        test: 'motor',
        part: 'motor',
        ways: [['The D-pad does not change the device on the screen', 'fix/gamepad'], ['The motors turn there, so look at the program', 'part/program']],
        looks: true,
      },
      ACTIVE_CONFIG,
      RESTART,
      {
        do: 'Unplug everything from the hub except the power cable. Plug in one motor, connect the battery again and test it. Add the others in the same way, one by one, and turn the robot off each time first.',
        why: 'So you find the one cable or motor that disturbs the rest.',
        at: ['motor'],
        source: 'revGeneral',
        quote: 'eliminating failure points one at a time is critical to finding the root cause',
        off: true,
        looks: true,
      },
      {
        do: 'Show getPower() and getMode() of one motor in telemetry and push the stick. If the power stays 0, the fault is in the program or the gamepad. If the mode is STOP_AND_RESET_ENCODER, add setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER) after the reset. If the power and the mode are right and the motor still stands, look at the motor port and the cables.',
        why: 'getPower() shows what your program asked for, not what the motor gets. After a reset of the encoder the motor stays without power until the program chooses another mode, even if setPower() is called.',
        part: 'motor',
        source: 'runMode',
        quote: 'side effect of placing a motor in this mode, power is removed from the motor',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['device-name', 'gamepad'],
  },
  {
    id: 'wrong-way',
    title: 'A wheel turns the wrong way or the robot drives crooked',
    checks: [
      {
        do: 'Put the robot on blocks and push the left stick forward. Every wheel must turn forward. In the program, reverse the direction of each wheel that turns backward.',
        part: 'motor',
        source: 'sample',
        quote: 'Keep testing until ALL the wheels move the robot forward when you push the left joystick forward.',
      },
      {
        do: 'Start the motors one by one with the program Test Hardware. The wheel that turns must be the one that its name says. If another one turns, exchange the two plugs or the two names in the configuration.',
        ...TEST_HARDWARE,
        source: 'testHardware',
        quote: 'Remember to also look at the physical robot and make sure your motors and servos are moving as expected.',
        ours: true,
        test: 'motor',
        at: ['motor'],
      },
      { do: 'If you have mecanum wheels, look at the robot from above. The rollers on top of the wheels must form an X.', why: 'If they do not, check the wheels on each side: one must be a left wheel and one a right wheel.', part: 'motor', source: 'revMecanum', quote: 'look from the top down on the drivetrain. Following diagonal lines created from the angle of the rollers should form an "X"' },
      { do: 'Turn every wheel by hand and look for one that is hard to move.', part: 'motor', off: true, looks: true },
      {
        do: 'Check that each encoder plug belongs to the motor plug next to it. Put the robot on blocks and open the program Test Hardware. Choose one drive motor, lay the gamepad away, turn the wheel of this motor one full turn by hand and read the number after Encoder. Do the same with every drive motor. All numbers must change by about the same amount. If a number changes only when you turn another wheel, two encoder plugs are exchanged. If it never changes, its plug is loose.',
        why: 'In the mode RUN_USING_ENCODER the hub controls the speed of each motor with the encoder of the same port. With exchanged or loose encoder plugs a wheel can run at a wrong speed, and the robot drives in a curve. In Test Hardware one side may count down: this is normal, because your program reverses it later.',
        at: ['motor', 'encoder'],
        part: 'motor',
        source: 'revFeedback',
        quote: 'the Control Hub will use the encoder to take an active role in managing the motor’s speed',
        ours: true,
        deep: true,
        looks: true,
        test: 'sensor',
      },
    ],
    related: ['one-motor', 'position'],
  },
  {
    id: 'position',
    title: 'A motor runs at the wrong speed or misses its target position',
    checks: [
      {
        do: 'Look at the encoder number in the program Test Hardware and turn the motor forward by hand. The number must grow. Nobody may touch the gamepad meanwhile, and keep your fingers away from gears and belts.',
        why: 'If the number does not change, check the small encoder plug next to the motor plug.',
        at: ['encoder'],
        source: 'revEncoder',
        quote: 'As a motor moves forward, its encoder value increases.',
        ours: true,
        test: 'sensor',
        looks: true,
      },
      { do: 'In the configuration, check that the motor type is the motor you use.', part: 'driver', source: 'motorModes', quote: "it's VERY important to set the correct motor type for the motor in the Robot Configuration" },
      { do: 'Plug encoders with many counts, such as the REV Through Bore, into port 0 or 3.', at: ['encoder 0', 'encoder 3'], source: 'hubTips', quote: 'should be placed on Ports 0 or 3 to ensure counts aren\'t missed' },
      { do: 'With RUN_TO_POSITION, set the power to a positive number. The target decides the direction.', part: 'hub', source: 'motorModes', quote: 'in RUN_TO_POSITION mode, the value is intended to be unsigned' },
      {
        do: 'Search the code for setPower() on motors in the mode RUN_USING_ENCODER. Use setVelocity() there: it takes a speed in encoder counts per second. Show getVelocity() next to the speed you asked for in the telemetry. If the motor always stays below it, choose a lower speed that it reaches also with a half empty battery.',
        why: 'In this mode setPower(1) does not mean full power. The software asks for a speed, usually about 85 percent of the top speed of the motor type in the configuration. So a shooter or a drive looks weak although the motor is good.',
        part: 'motor',
        source: 'revFeedback',
        quote: 'You can still provide a power level in RUN_USING_ENCODER mode, but this is not recommended, as it will limit your target speed significantly.',
        laptop: true,
        deep: true,
      },
    ],
    related: ['wrong-way'],
  },
  {
    id: 'servo',
    title: 'A servo does not move, shakes or gets hot',
    checks: [
      { do: 'Move this servo with the program Test Hardware.', ...TEST_HARDWARE, test: 'servo', part: 'servo', ways: [['The servo moves well there, so look at the program', 'part/program']], looks: true },
      ACTIVE_CONFIG,
      { do: 'Check that the black, red and white wires match the symbols on the hub. Check the extension cables too.', at: ['servo'], source: 'wiring', quote: 'Be sure to match the black, red, and white wires with the color-coded symbols on the Hub.', off: true },
      { do: 'If the servo is a strong one, leave the port next to it empty: use only 0, 2, 4 or only 1, 3, 5.', at: ['servo 0', 'servo 2', 'servo 4'], source: 'hubTips', quote: 'in order to maximize the power available to each servo', off: true },
      { do: 'Take the arm off the servo, turn the robot on and try again. If the servo runs well now, the mechanism is too heavy or stuck.', part: 'servo', source: 'revServos', quote: 'a servo can stall when a mechanism needs to hold something or a heavy object blocked the path of the servo motion', ours: true, off: true, ways: [['The servo runs well without the arm', 'fix/stuck']], looks: true },
      { do: 'Check the number in setPosition(). It must be between 0 and 1.', part: 'hub', source: 'common', quote: 'can only be passed a value from 0 to 1' },
      {
        do: 'When a servo dies in a match, look at once whether the servo on the port next to it is dead too. Ports 0-1, 2-3 and 4-5 are pairs. If both are dead and work again after a few minutes of rest, the pair has probably switched itself off because of too much current. Find out which of the two pushes against something all the time, and change its position in the program so that it stops earlier.',
        why: 'Each pair has one part that gets hot from too much current and cuts the power until it is cool. A pair is made for 2 A, and one strong servo that cannot reach its position can draw that much alone. If only one servo was dead, look at this servo and its cable.',
        at: ['servo'],
        part: 'servo',
        source: 'forumServo',
        quote: 'At some point the PTC will become too hot and overload and stop current flowing through the port completely, until the PTC cools off and again allows the current to pass.',
        ours: true,
        laptop: true,
        deep: true,
      },
      {
        do: 'If a continuous rotation servo turns and does not stop, look at its type in the configuration. On the Driver Station open the menu, then Configure Robot, and choose Continuous Rotation Servo for its port, not Servo. Save. In the program use CRServo instead of Servo for it and stop it with setPower(0).',
        why: 'A continuous rotation servo works like a small motor: it gets a speed, not a position. setPosition() cannot send it to a place. The type in the configuration and the type in the program must be the same, otherwise the program does not find the servo.',
        part: 'servo',
        source: 'forumStopServo',
        quote: 'For that servo’s drop-down menu, choose “Continuous Rotation Servo” (not “Servo”).',
        laptop: true,
        deep: true,
      },
    ],
    related: ['stuck'],
  },
  {
    id: 'stuck',
    title: 'An arm, lift or intake is stuck',
    checks: [
      { do: 'Stop the program. Do not push a stuck mechanism with motor power: a motor that cannot turn can burn out.', source: 'revMotors', quote: 'When the motor is producing more waste heat than the motor body is capable of dissipating the motor will eventually overheat and fail.', ours: true, note: true },
      { do: 'Move the mechanism by hand and find the place where it stops. Hold a raised arm or lift: without power it can drop, and rubber bands can pull it.', source: 'safety', quote: 'Lower all raised robot mechanisms or devices that could drop down to a lower position on the robot.', ours: true, off: true, looks: true },
      { do: 'Look for a caught wire at the place where the mechanism stops. Tie the wire so that it cannot get there again.', source: 'wiring', quote: 'An unconstrained wire is likely to get caught and pulled as one component moves past another.', ours: true, off: true },
      { do: 'Check that all nuts and bolts are tight and that no metal is bent or in the way. Look for a slipped belt or a game piece too.', source: 'mentor', quote: 'After each match, ensure that all nuts and bolts are tight, that metal is not bent or impairing motion, and that all wires are still firmly attached.', ours: true, off: true },
      {
        source: 'safety', quote: 'Relieve any compressed or stretched springs or tubing.', ours: true,
        do: 'Lower the arm or lift all the way or let somebody hold it, and take off rubber bands. Then take the motor off the mechanism, turn the robot on and try the motor alone.',
        why: 'Without the motor a raised mechanism drops. If the motor turns alone, the fault is in the mechanism.',
        part: 'lift',
        off: true,
        ways: [['The motor does not turn alone either', 'fix/one-motor']],
        looks: true,
      },
      {
        do: 'Show getCurrentPosition() and getTargetPosition() of the motor in telemetry and run it for a moment, hands away. If the mechanism stands at its end and the two numbers stay apart, the target lies behind the hard stop and the motor keeps pushing. Stop the program and choose a target that it can reach.',
        why: 'In RUN_TO_POSITION the motor does not give up by itself: it pushes and gets hot. All targets also shift if the arm was not fully down when the encoder was set to zero.',
        part: 'lift',
        source: 'revFeedback',
        quote: 'If the motor is unable to reach the determined position the motor will continue to run attempting to reach or maintain that position, which can lead to the motor stalling and overheating.',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['slips', 'falls'],
  },
  {
    id: 'slips',
    title: 'A chain, belt or string slips or came off',
    checks: [
      {
        do: 'Turn the robot off, lower the arm or lift, and press on the middle of the chain or belt. If it can climb over the teeth, it is too loose. Loosen the screws of one shaft, slide the shaft away until the chain or belt is snug, and tighten the screws again. If the shaft cannot slide, add a tensioner (a small part that takes up the slack).',
        why: 'A loose chain or belt skips teeth when the mechanism works hard. If it is snug at rest and still skips, the frame between the two shafts probably bends: make it stiffer. Do not make a belt very tight, because that wears it out sooner.',
        part: 'motor',
        source: 'revBelts',
        quote: 'a loose belt may jump teeth in situations where torque is high',
        off: true,
      },
      {
        do: 'Turn the robot off and look along the chain or belt from its end. Both sprockets (or pulleys) must stand in one straight line, and their shafts must be parallel. If one stands further out, slide it back into line and hold it there with spacers or shaft collars (rings that clamp on the shaft).',
        why: 'A chain that comes off to the side usually runs on two sprockets that are not in line. A sprocket can also slide along its shaft during a match.',
        part: 'motor',
        source: 'revLine',
        quote: 'If two sprockets are not perfectly aligned with each other, the chain between them will run off the sprockets.',
        off: true,
      },
      {
        do: 'Lower the lift all the way, turn the robot off and follow the string from the motor to its end. Take off stretched rubber tubing first, slowly. The string must lie in the groove of every pulley and be wound onto the spool without a tangle. If it left a pulley, take out the bolt of this pulley, lay the string into the groove and put the bolt back. Then move the lift by hand once and watch the string.',
        why: 'One place where the string left its pulley or its spool is enough to jam the lift or to make it crooked.',
        part: 'lift',
        source: 'revLift',
        quote: 'Run the string over the pulley at the top of the first stage and down to the winding spool. Secure the string onto the winding spool.',
        ours: true,
        off: true,
      },
      {
        do: 'Turn the robot off, lower the arm or lift, hold the shaft still and try to turn the sprocket, pulley or spool on it. If it turns or slides on the shaft, the chain, belt or string is not the fault: tighten the set screw or the clamp screws of its hub. On a shaft with a flat side the set screw must press on the flat side.',
        why: 'From outside, a hub that slips on its shaft looks like a chain or belt that slips. A set screw is a tiny screw that presses on the shaft, and it can come loose. On a six-sided (hex) shaft a part cannot turn, but it can still slide.',
        part: 'motor',
        source: 'revShafts',
        quote: 'removes the need for set screws, which can loosen over time and can damage shafts so that they become unusable',
        ours: true,
        off: true,
      },
      {
        do: 'If the chain opened, look at its connecting link, the link with a small removable clip. Do this with the robot off and the arm or lift lowered. The clip must sit in the grooves of both pins. If the link or the clip is bent, throw it away and put in a new one. If the chain has no such link, look for a pin that sticks out at one side.',
        why: 'A connecting link can be used many times, but it can bend. A bent one can open again in the next match. Wear safety glasses when you push the clip on, because it can jump off.',
        part: 'motor',
        source: 'revChain',
        quote: 'At the point that connecting links become bent they should be discarded.',
        ours: true,
        off: true,
      },
      {
        do: 'Watch the string of the lift when the lift arrives at the bottom, hands away. If the motor still turns and the string gets loose, it can leave the spool or get tangled there. Show getCurrentPosition() in telemetry and note the number at the bottom and at the top. Let the program stop the motor a little before these two numbers.',
        why: 'A string can only pull. When the lift stands on its lower end and the motor keeps unwinding, the loose string can jump off the spool or the pulley. At the top the motor pulls until the string slips or breaks.',
        part: 'lift',
        source: 'gobildaSlide',
        quote: 'recommended to utilize the encoder on the 5203 Series motor so you can start and stop your slide kit at the limits of the travel',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['stuck', 'falls'],
  },
  {
    id: 'falls',
    title: 'An arm or lift falls down or does not hold its place',
    checks: [
      {
        do: 'Find out when the arm or lift falls: while the program runs, or only after STOP or without power. Raise it a little with the program, put something soft under it and keep hands and heads away. If it falls only after STOP or without power, this is normal for many robots: a motor holds only while a program gives it power. Then lower the arm before the program ends.',
        why: 'It also happens between autonomous and TeleOp, because one program has ended and the next one has not started yet. If the arm falls while the program runs, go on with the next checks.',
        part: 'lift',
        source: 'revFeedback',
        quote: 'The motor will continue to hold its position even after it has reached its target, unless you set the velocity or power to zero, or switch to a different motor mode.',
        ours: true,
        note: true,
      },
      {
        do: 'Lower the arm or lift, turn the robot off and move the arm a little by hand. Watch the shaft of the motor. If the arm moves and the shaft does not turn, something slips between them: tighten the set screw or the clamp of the hub, and look for a loose chain, belt or string. On a shaft with a flat side the set screw must press on the flat side.',
        why: 'The motor can hold its own shaft, but the arm still drops if the hub turns on the shaft. No change in the code can repair this.',
        part: 'lift',
        source: 'revMotors',
        quote: 'set screws that can come loose or not be tightened sufficiently',
        ours: true,
        off: true,
      },
      {
        do: 'Look in the program for setZeroPowerBehavior(). For the motor of the arm or lift it should be DcMotor.ZeroPowerBehavior.BRAKE, not FLOAT. Set it in every program, before START. Then raise the arm a little, let go of the stick and watch, hands away: with BRAKE it should sink more slowly.',
        why: 'BRAKE only slows the motor down while its power is zero. It does not hold a heavy arm in its place. If the arm still sinks, let the motor hold it with RUN_TO_POSITION: that is the next check.',
        part: 'lift',
        source: 'zeroPower',
        quote: 'The motor stops and then brakes, actively resisting any external force which',
        ours: true,
        laptop: true,
      },
      {
        do: 'Let the motor hold the arm with RUN_TO_POSITION. The encoder cable must be plugged in. In this order: setTargetPosition(), then setMode(DcMotor.RunMode.RUN_TO_POSITION), then setPower() with a positive number. When the arm has arrived, do not set the power to 0. Keep hands away: the arm moves as soon as it has power.',
        why: 'In this mode the hub itself keeps the arm at the target. With power 0 the holding ends and the arm falls. You do not need a loop that waits for isBusy(), so you can drive at the same time.',
        part: 'lift',
        source: 'revFeedback',
        quote: 'The motor will continue to hold its position even after it has reached its target.',
        laptop: true,
      },
      {
        do: 'Show getCurrentPosition() of the arm or lift motor in telemetry and watch the number while the arm sinks. Put something soft under it and keep your hands away. If the number changes together with the arm, the motor is being turned back: it is too weak or the program does not hold it. If the arm sinks and the number stays almost the same, something slips behind the motor: a set screw, a chain, a belt or the string.',
        why: 'The encoder of most FTC motors counts the turns of the motor, not the movement of the arm. So this number tells you whether to look at the program and the load or at the mechanics. If the number never changes at all, check the encoder cable first.',
        part: 'lift',
        source: 'revFeedback',
        quote: 'These encoders are able to count the number of revolutions of the motor also sometimes called "ticks".',
        ours: true,
        laptop: true,
        note: true,
        deep: true,
      },
      {
        do: 'Search the code of the arm or lift for every line that takes its power away while it is up. Look for setPower(0), for example after a loop with isBusy() or in the else when no button is pressed, and for STOP_AND_RESET_ENCODER. Remove them there, or give the motor a target to hold instead. Reset the encoder only when the arm is all the way down.',
        why: 'For wheels power 0 after a move is right, but an arm falls. The mode STOP_AND_RESET_ENCODER takes the power away too, and the place where the arm is then becomes the new zero, so all target positions are wrong afterwards.',
        part: 'lift',
        source: 'runMode',
        quote: 'side effect of placing a motor in this mode, power is removed from the motor',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['slips', 'position', 'moves-on-init'],
  },
  {
    id: 'expansion-hub',
    title: 'The Expansion Hub is missing or stops responding',
    checks: [
      { do: 'Look at the light on the Expansion Hub. If it is off, check the power cable from the Control Hub.', part: 'expansion', source: 'chartExpansion', quote: 'Check that the Expansion Hub is receiving power from the Control Hub.' },
      { do: 'Push in the thin data cable between the two hubs. Then add a second one in the other pair of ports.', at: ['rs485'], source: 'hubTips', quote: 'you can use two data cables utilizing both ports to ensure that if one cable fails communications aren\'t lost', off: true },
      { do: 'Try a new data cable.', why: 'Bad contact in this cable makes the hub come and go.', at: ['rs485'], source: 'forumExpansion', quote: 'the 3-wire data cable is the usual suspect for this kind of failure', off: true },
      { do: 'Make a new configuration: scan and look whether the Expansion Hub appears. Save it under a new name and keep the old one.', why: 'Type every device name exactly as in the old configuration, because your program looks for these names. It takes time, so do not start it between two matches.', part: 'driver', source: 'chartExpansion', quote: 'Create a new configuration file.' },
      { do: 'If its light stays off although it gets power, update its firmware with the REV Hardware Client.', part: 'expansion', source: 'revExpansion', quote: 'The LED on the Expansion Hub is not lighting up', laptop: true },
      {
        do: 'Test the Expansion Hub alone on a Windows laptop. Turn the robot off, unplug the data cable between the hubs and connect the mini USB port of the Expansion Hub to the laptop. Open Device Manager and look under Universal Serial Bus controllers for USB Serial Converter. If it is missing, try another USB cable. If it is still missing, the hub is probably broken: write to REV. If it is there, look again at the data cable, its ports and the configuration.',
        why: 'This helps to separate a broken hub from a bad cable between the hubs. It tests only the USB part of the hub, so it is not a full proof that the hub is good. The light may blink orange during the test: without the 12 V battery this is normal. The cable must carry data, not only charge.',
        part: 'expansion',
        source: 'revExpansion',
        quote: 'If this is not present there maybe a larger issue with your hub.',
        off: true,
        laptop: true,
        note: true,
        deep: true,
      },
    ],
    related: ['static'],
  },

  // Camera and sensors
  {
    id: 'camera',
    title: 'The camera is not found',
    checks: [
      { do: 'Plug the camera straight into the blue USB 3.0 port.', at: ['usb3'], source: 'webcam', quote: 'The UVC camera can plug directly into the USB 3.0 port on the REV Control Hub.' },
      { do: 'Choose the camera in the program Test Hardware. After isAttached it must say true.', ...TEST_HARDWARE, test: 'sensor', part: 'camera', ways: [['It says true, so look at the program', 'part/program']], looks: true },
      { do: 'Open Configure Robot on the Driver Station and press Scan. The camera must appear as Webcam 1.', part: 'driver', source: 'webcam', quote: 'should detect the webcam and give it a default name' },
      { do: 'Check that your code uses the same camera name as the configuration.', part: 'hub', source: 'webcam', quote: 'If you change the webcam name, make sure your Op Modes refer to this new name.' },
      ACTIVE_CONFIG,
      {
        do: 'Find out whether the camera works in the USB 2.0 port but not in the blue USB 3.0 port. If so, do not leave it in the USB 2.0 port: update the FTC software to version 11.2 or newer. Then search the log file for "found webcam" and note the two numbers after vid and pid. Before the program opens the camera, call CameraCompatibilityManager.getInstance().addQuirk(vid, pid, CameraCompatibilityManager.Quirk.AVOID_LIB_USB_RESET_DEVICE) with these numbers.',
        why: 'Some cameras, for example the ArduCam B0454, do not survive the USB restart that the software does when it opens a camera. This line switches the restart off for your camera. The USB 2.0 port shares its connection inside the hub with the Wi-Fi, so a camera there can cut the link to the robot.',
        at: ['usb3', 'usb2'],
        part: 'camera',
        source: 'releaseNotes',
        quote: 'Adds ability to set UVC camera "quirks" from user code to control compatibility flags used inside the low level UVC driver.',
        ours: true,
        laptop: true,
        deep: true,
      },
      {
        do: 'If you use two webcams on one USB hub and one of them gives no picture, make their pictures smaller. In the VisionPortal builder of both cameras set setCameraResolution(new Size(320, 240)). If both work now, the two cameras together sent too much data through the one USB port. Keep the small pictures or use only one camera at a time.',
        why: 'Both cameras send their pictures through one USB port. When it is too much, one camera can stop although its cable and its name are right. The robot then sees no AprilTags with it.',
        at: ['usb3'],
        part: 'camera',
        source: 'twoCameras',
        quote: 'one webcam or the other may stop streaming above roughly 640x360 resolution',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['static'],
  },
  {
    id: 'imu',
    title: 'The robot loses its direction or the IMU shows zero',
    checks: [
      { do: 'Choose the IMU in the program Test Hardware and turn the robot on the floor. The numbers after Yaw Pitch Roll must change.', ...TEST_HARDWARE, test: 'sensor', part: 'hub', ways: [['The numbers change there, so look at the program', 'part/program']], looks: true },
      I2C0,
      {
        do: 'Push the battery plug in all the way and swap in a charged battery. Then update the operating system of the Control Hub to version 1.1.4 or newer.',
        why: 'A hit with static electricity, a loose battery plug or low voltage can reset the IMU. The update makes this rarer. If it keeps failing, write to REV.',
        source: 'revImu',
        quote: 'Unexpected IMU Resets have also occurred due to poor battery connection or low voltage',
        laptop: true,
        erases: true,
        ways: [['It works until the next hit', 'fix/static']],
      },
      { do: 'Check which hub the IMU is configured on. Newer Expansion Hubs have none.', part: 'expansion', source: 'revExpansion', quote: 'Expansion Hubs purchased AFTER December 2021 no longer include an internal IMU' },
      {
        do: 'Run the sample program ConceptExploringIMUOrientation and turn the robot by hand. Copy the sample into your project and delete the line @Disabled first. Lift the front: pitch must grow. Lift the left side: roll must grow. Turn the robot to the left: yaw must grow. If not, change the direction of the logo and of the USB ports with the gamepad until all three are right. Then put these two directions into your program.',
        why: 'The program must know how the hub is mounted on the robot. With a wrong direction the IMU shows changing numbers that look fine, but the robot steers wrong.',
        part: 'hub',
        source: 'imuSample',
        quote: 'Yaw value should INCREASE as the robot is rotated Counter Clockwise.',
        laptop: true,
        deep: true,
      },
    ],
    related: ['static'],
  },
  {
    id: 'drifts',
    title: 'Autonomous ends in a different place every time',
    checks: [
      {
        do: 'Put the robot in exactly the same place and direction every time, then press INIT, and do not touch it until START. On your practice field mark the place of two wheels with tape, or push one side of the robot flat against the field wall. Run the autonomous program three times. If the robot now ends in the same place, the start was the cause.',
        why: 'The program measures everything from the start. A robot that starts only 2 degrees turned is already about 8 cm off after 2.4 m. If you have a goBILDA Pinpoint (a small odometry computer), also wait until its light is green: it must stand still while it sets its direction to zero, or its numbers drift.',
        part: 'frame',
        source: 'pinpoint',
        quote: 'Set the location of the robot - this should be the place you are starting the robot from',
        ours: true,
      },
      {
        do: 'Look in the program whether the robot drives for a time, with sleep() or ElapsedTime. If it does, change it so that it drives a distance with the encoders: the sample RobotAutoDriveByEncoder_Linear shows how. Until then start every time with a fully charged battery.',
        why: 'With the same power number, motors turn slower when the battery is weaker. So 2 seconds of driving are a different distance every time. An encoder counts how far the motor has really turned.',
        part: 'battery',
        source: 'revAuto',
        quote: 'Moving the motors to a specific position, using the encoders, removes any potential inaccuracies or inconsistencies from using Elapsed Time.',
        laptop: true,
      },
      {
        do: 'Lower the drive speed in autonomous, for example to 0.4, and run it three times. If the robot now ends in the same place, its wheels were probably slipping. Keep the lower speed or let the robot speed up and slow down gently. Then turn the robot off, clean the dust from the wheels and check that no wheel is loose on its shaft.',
        why: 'When a wheel slips, its encoder keeps counting although the robot does not move that far. This happens most when the robot starts fast, stops hard or touches something.',
        part: 'motor',
        source: 'gobildaPod',
        quote: 'your drive wheels may slip if your chassis accelerates too quickly, contacts an object (or another robot), or moves in an unpredictable way',
        ours: true,
        laptop: true,
      },
      {
        do: 'If the robot turns too far or too little, look at how the program measures the turn. If it uses time or wheel encoders, use the IMU instead: the sample RobotAutoDriveByGyro_Linear shows how. If it already uses the IMU, check that imu.resetYaw() runs once at the start of autonomous, right after START.',
        why: 'The IMU is the sensor in the Control Hub that measures the direction (heading, yaw) of the robot itself, so slipping wheels matter much less. It keeps its zero from the program before, so without resetYaw() the second run can turn to a wrong angle.',
        part: 'hub',
        source: 'gyroSample',
        quote: 'In this sample, the heading is reset when the Start button is touched on the Driver Station.',
        ours: true,
        laptop: true,
      },
      {
        do: 'Show at the end of autonomous the position and the heading that the program believes, and add sleep(2000) so that the text stays. Start three times from the same place and measure with a tape where the robot really stands. If the numbers are the same but the places differ, the measurement is wrong: look for slipping wheels or odometry wheels that lift off the floor. If the numbers differ too, the program ends its moves too early or too late: look at time limits and at how close to the target it must come.',
        why: 'These two faults look the same from outside but need different repairs. More tuning of the numbers cannot help while the robot measures its own movement wrong.',
        part: 'driver',
        source: 'gyroSample',
        quote: 'Add a sleep(2000) after any step to keep the telemetry data visible for review',
        ours: true,
        laptop: true,
        note: true,
        deep: true,
      },
      {
        do: 'Test the odometry by pushing the robot by hand. For a goBILDA Pinpoint copy the sample SensorGoBildaPinpoint, set your own type of pod (odometry wheel) and your own offsets, and delete the line @Disabled. Push the robot 48 inches straight forward along a tape measure: X must grow by about 48 and Y must stay near 0. Push it to the left: Y must grow. Then turn it half around, with its middle over the same spot: X and Y must stay close to the old numbers.',
        why: 'If a number goes down instead of up, change its direction in setEncoderDirections(). If the distance is wrong, the pod type is wrong or the odometry wheel lifts off the floor. If only the turn moves X and Y a lot, the offsets are wrong. Do not test with a full turn: after a full turn a wrong offset cancels itself out and you do not see it.',
        part: 'sensor',
        source: 'pinpoint',
        quote: 'The X (forward) pod should increase when you move the robot forward.',
        ours: true,
        laptop: true,
        deep: true,
        looks: true,
      },
    ],
    related: ['imu', 'position', 'wrong-way'],
  },
  {
    id: 'sensor',
    title: 'A sensor shows zero or wrong numbers',
    checks: [
      { do: 'Choose the sensor in the program Test Hardware and move something in front of it. The numbers must change.', ...TEST_HARDWARE, test: 'sensor', part: 'sensor', ways: [['The numbers change there, so look at the program', 'part/program']], looks: true },
      ACTIVE_CONFIG,
      { do: 'Check that the sensor is in the right kind of port, and read which channel it needs.', at: ['i2c', 'digital', 'analog'], source: 'hubTips', quote: 'Some REV sensors are only designed to be configured and used on the N or N+1 channels', off: true },
      { ...I2C0, do: 'If the sensor is in I2C port 0, move it to port 1, 2 or 3 and change the configuration.', why: 'The IMU inside the hub is connected to the same wires as port 0.', quote: 'Port 0 shares an I2C bus with the IMU' },
      { do: 'Swap the sensor and its cable with ones that work, one at a time.', at: ['i2c', 'digital', 'analog'], source: 'revHello', quote: 'when testing a component there may be multiple points of failure such as the port, wire, program, or device itself', ours: true, off: true },
      {
        do: 'If a color sensor always shows very small numbers, read it with getNormalizedColors() and raise setGain() step by step. In the sample SensorColor hold button A for more and B for less. Stop before all colors come near 1, and do it in the light of the competition field.',
        why: 'The gain multiplies the values of the sensor. It has no effect on red(), green() and blue(), so a team that uses these can change it without seeing any difference.',
        at: ['i2c'],
        part: 'sensor',
        source: 'releaseNotes',
        quote: 'The gain value is only applied to the argb() and getNormalizedColors() methods, not to the raw color methods.',
        laptop: true,
        deep: true,
      },
    ],
    related: ['static'],
  },

  // Program
  {
    id: 'device-name',
    title: 'Error: unable to find a hardware device with the name',
    checks: [
      { do: 'Compare the name in the error with the name in the configuration, letter by letter. Capital letters matter.', part: 'driver', source: 'common', quote: 'The spelling is case sensitive, so the names must match exactly.' },
      ACTIVE_CONFIG,
      {
        do: 'Look at which hub the missing device is configured. If it is on the Expansion Hub, look on the Driver Station for the message "was missing at startup". If it is there, the name can be right, but the hub was not found when the robot started. Turn the robot off, repair the cables to that hub and turn the robot on again.',
        why: 'The software leaves out all devices of a hub that it did not find at startup. So one bad cable looks like a wrong name in the code. Plugging the cable in later is not enough: the robot must start again.',
        at: ['rs485'],
        part: 'expansion',
        source: 'releaseNotes',
        quote: 'Specifies that this condition requires a Robot Restart before the hub can be used.',
        ours: true,
        deep: true,
      },
    ],
  },
  {
    id: 'not-in-list',
    title: 'Our program is not in the list on the Driver Station',
    checks: [
      { do: 'If you program in Blocks, press Save Op Mode. Nothing is saved by itself. Then check in the list of programs that yours is marked as Enabled.', part: 'driver', source: 'blocks', quote: 'Only the SAVE operation will actually save the OpMode to a .blk file onto the device.' },
      { do: 'If you program in Java, look at the lines above the class. It needs @TeleOp or @Autonomous there, and no @Disabled.', part: 'hub', source: 'opModes', quote: 'comment out this line to enable the OpMode and allow it to be run on the Robot Controller' },
      { do: 'In OnBot Java press the button with the wrench and wait for the words Build succeeded. In Android Studio press Run.', why: 'One error in any file stops the build.', at: ['usbc'], source: 'onBot', quote: 'before you can execute your changes on the Robot Controller, you must first build the op mode', laptop: true },
      { do: 'In an old project without @TeleOp and @Autonomous, check that the OpMode is registered.', part: 'hub', source: 'common', quote: 'If they created the OpMode but did not register it, it will not be visible on the Driver Station.' },
      {
        do: 'If all programs from Android Studio are gone at once, ask who updated the Control Hub. Open the project on the laptop with the newest code and press Run in Android Studio to install it again. From now on update the Robot Controller app only through Android Studio.',
        why: 'Programs made in Android Studio are a part of the Robot Controller app. When the REV Hardware Client installs its own app, your programs disappear from the hub. They are still on the laptop.',
        part: 'hub',
        source: 'appUpdate',
        quote: 'the RC App with the Team Code embedded is removed and replaced with the default RC App',
        laptop: true,
        deep: true,
      },
      {
        do: 'Search the list for the name of your program with a minus and a second name behind it, for example "Main Auto-RedAuto". If it is there, two programs have the same name. Search all files for name = in the lines @TeleOp and @Autonomous and give each program its own name. Then build again.',
        why: 'This happens easily when you copy a program or a sample and change only the class. The software adds the name of the class to the name in the list, so you can also start the old program by mistake.',
        part: 'driver',
        source: 'releaseNotes',
        quote: 'Two OpModes with the same name now automatically get renamed with the name followed by a "-" and the class name allowing them to both be on the device.',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
  },
  {
    id: 'red-error',
    title: 'The program stops with a red error',
    checks: [
      { do: 'Read the red text on the Driver Station and note it down. It says what went wrong.', part: 'driver', source: 'common', quote: 'uncaught exception: Unable to find a hardware device with the name', ours: true, ways: [['It says that a hardware device was not found', 'fix/device-name']], looks: true },
      { do: 'If the error says that a number is invalid, keep motor power between -1 and 1 and servo position between 0 and 1.', part: 'hub', source: 'common', quote: 'can only be passed a value from -1 to 1' },
      {
        do: 'Find in the log file which line of your program has the error. Join the Wi-Fi of the robot with a laptop and open http://192.168.43.1:8080 in the browser. Then press Manage and Download Logs.',
        why: 'Look there for the name of your file with a number after it. The number is the line.',
        part: 'hub',
        source: 'revLogs',
        quote: 'connecting to the Robot Controller Console allows downloading the logs through the manage tab',
        laptop: true,
        ways: [['I have the log file: read it here', 'box']],
        looks: true,
      },
      { do: 'If the error says null, something in that line was used before it was created.', part: 'hub', source: 'common', quote: 'This error occurs when a method is called on an object that is null at the time of the call.' },
      {
        do: 'Read how the red text begins. If it is "System exception: NullPointerException" right after INIT, look for hardwareMap outside of a method, in the lines where variables are declared. Move the hardwareMap.get() into init() or runOpMode(). Look at your own classes for the arm or the claw too. Then choose Restart Robot in the menu.',
        why: 'hardwareMap is the list of configured devices. It is still empty (null) while the program object is being created. The software fills it only just before init() or runOpMode() starts.',
        part: 'hub',
        source: 'common',
        quote: 'make sure the object was instantiated',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['device-name'],
  },
  {
    id: 'moves-on-init',
    title: 'The robot moves as soon as you press INIT',
    checks: [
      { do: 'Check that waitForStart() comes before the first command that moves something.', why: 'This is for a LinearOpMode and for Blocks. In a program with init() and loop(), nothing in init() may move.', part: 'hub', source: 'common', quote: 'it might start moving instantly as soon as the OpMode is selected' },
      {
        do: 'Search the code that runs before START for RUN_TO_POSITION together with setPower(). Look into your classes for the arm and the lift too. Put the mechanism into its start position by hand while the robot is off. In the code first set the counter to zero with STOP_AND_RESET_ENCODER, and give power only after START.',
        why: 'In this mode the motor drives to its target as soon as it has power. The encoder keeps its number from the program before, so target 0 can be far away from where the arm is now. Keep your hands away while you test it.',
        part: 'lift',
        source: 'revFeedback',
        quote: 'Remember it is recommended to always reset the encoder during initialization, however you will need to make sure your robot has been reset physically to the initialization position.',
        ours: true,
        laptop: true,
        deep: true,
      },
    ],
    related: ['drives-alone'],
  },
  {
    id: 'wont-stop',
    title: 'The robot does not stop, or the app hangs after STOP',
    checks: [
      { do: 'Turn the robot off with its main switch before anybody touches it.', part: 'switch', source: 'safety', quote: 'turn off the main power switch and unplug the battery', ours: true, note: true },
      RESTART,
      { do: 'Check every loop in the code. Each one needs opModeIsActive() in its condition.', why: 'This is for a LinearOpMode and for Blocks.', part: 'hub', source: 'common', quote: 'The correct way to prevent a runaway or unresponsive OpMode is to use an interruptible method as the loop condition, such as opModeIsActive()' },
      {
        do: 'If the app started itself again after STOP, open the log file of the robot and search for "stuck in stop". Below it look for "Begin thread dump" and then for the name of your own file with a number after it. The number is the line where your program was at that moment. Look for a loop there, or in the method that called it, that does not end after STOP.',
        why: 'After STOP a program has about 1 second to end. If it does not, the app writes down what every part of the program was doing and starts itself again. If you only see the window "OpMode Force-Stopped", the app could stop the program without a restart. Then the log has no such list, but a loop without opModeIsActive() is still the likely cause.',
        part: 'hub',
        source: 'common',
        quote: 'as a safety measure it will record an error message in the log file and then crash itself',
        ours: true,
        laptop: true,
        deep: true,
        looks: true,
      },
    ],
    related: ['drives-alone', 'late'],
  },
  {
    id: 'other',
    title: 'Something else is wrong',
    checks: [
      RESTART,
      { do: 'Swap in a fully charged battery.', why: CHARGER, part: 'battery', source: 'revGeneral', quote: 'ensure batteries and phones are charged before a match' },
      {
        do: 'Unplug everything except the power cable. Connect the battery again, add the parts back one at a time and test after each one. Turn the robot off before you plug in a part.',
        at: ['motor', 'encoder', 'servo', 'i2c', 'digital', 'analog'],
        source: 'revGeneral',
        quote: 'eliminating failure points one at a time is critical to finding the root cause',
        off: true,
        looks: true,
      },
      { do: 'Update the software of both hubs with the REV Hardware Client.', at: ['usbc'], source: 'revGeneral', quote: 'Keeping the control system up to date ensures the best performance!', laptop: true, erases: true },
    ],
  },
]

export const problem = (id: string) => PROBLEMS.find((p) => p.id === id)

/** `fault`: the problem that this light stands for. */
type Light = { id: string; name: Text; color: string; blinks: boolean; means: Text; fault?: string; ways: [Text, string][] } & Pick<Check, 'source' | 'quote' | 'ours'>
const EXPANSION: [Text, string] = ['This light is on the Expansion Hub', 'fix/expansion-hub']

/** What the light on the Control Hub means, Robot Controller app 6.0 or newer. */
export const LIGHTS: Light[] = [
  { id: 'off', name: 'No light', color: '', blinks: false, means: 'Usually this means that the hub gets no power.', fault: 'no-power', ways: [EXPANSION] },
  {
    id: 'green',
    name: 'Solid green',
    color: 'green',
    blinks: false,
    means: 'The hub works and is ready to connect. Every 5 seconds the Control Hub blinks blue once and an Expansion Hub usually twice: this is normal. A single port can still be broken.',
    source: 'startUp',
    quote: 'The Control Hub is ready to pair with the Driver Station when the LED turns green. Note: the light blinks blue every ~5 seconds to indicate that the Control Hub is healthy.',
    ways: [['Look at another part', ''], ['Look at the program', 'part/program']],
  },
  {
    id: 'blue',
    name: 'Solid blue',
    color: 'blue',
    blinks: false,
    means: 'The hub has power, but the Robot Controller app on it does not answer. For the first 30 seconds this is normal. The light does not say why.',
    source: 'revControl',
    quote: 'A solid blue status LED indicates the Robot Controller is not communicating to the I/O of the Control Hub, but not what the root cause is.',
    fault: 'solid-blue',
    ways: [EXPANSION],
  },
  {
    id: 'blink-blue',
    name: 'Blinking blue',
    color: 'blue',
    blinks: true,
    means: 'The hub has lost contact with the Robot Controller app. When the contact comes back, the blinking stops.',
    source: 'revLights',
    quote: 'Keep alive has timed out. Fault will clear when communication resumes.',
    fault: 'blinking-blue',
    ways: [EXPANSION],
  },
  { id: 'blink-orange', name: 'Blinking orange', color: 'orange', blinks: true, means: 'The hub gets less than 7 V. The battery is empty, or its power does not reach the hub.', source: 'revLights', quote: 'Battery Voltage is lower than 7V.', fault: 'blinking-orange', ways: [] },
  {
    id: 'blink-yellow',
    name: 'Blinking yellow',
    color: 'yellow',
    blinks: true,
    means: 'This is not a fault. Somebody held the button on the hub, and its Wi-Fi has changed to the 2.4 GHz band.',
    source: 'revLights',
    quote: 'Control Hub changed Wi-Fi Band to 2.4GHz after pressing the button',
    ways: [['The robot does not connect now', 'fix/cannot-connect']],
  },
  {
    id: 'blink-magenta',
    name: 'Blinking magenta',
    color: 'magenta',
    blinks: true,
    means: 'This is not a fault. Somebody held the button on the hub, and its Wi-Fi has changed to the 5 GHz band.',
    source: 'revLights',
    quote: 'Control Hub changed Wi-Fi Band to 5GHz after pressing the button',
    ways: [['The robot does not connect now', 'fix/cannot-connect']],
  },
]

/** The light that a problem is about. The AI also names lights themselves, as light/blue. */
export const lightOf = (id: string) => LIGHTS.find((l) => id === `light/${l.id}` || id === l.fault)

/** A program made in Android Studio is a part of the Robot Controller app. */
export const ERASES = { source: 'appUpdate', quote: 'Android Studio users should NEVER update the RC App using anything but Android Studio!' } as const
