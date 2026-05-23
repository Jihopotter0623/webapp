import { Project, TimelineExperience, Certification } from './types';

export const EXPERIENCES: TimelineExperience[] = [
  {
    id: 'exp-1',
    year: '2025',
    title: '2025 Robot Challenge: SUMO',
    description: '스스로 상대방 로봇을 감지하고 스모 경기장 밖으로 밀어내도록 설계된 자율형 스모 로봇 대회 경기 참가.',
    role: '팀 리더 & 메카닉 디자인',
    tags: ['Robot Building', 'Problem Solving', 'Teamwork']
  },
  {
    id: 'exp-2',
    year: '2026',
    title: '2026 RoboCup Korea Open: CoSpace Rescue U12',
    description: '가상 및 실제 환경에서의 로봇 자율 주행 컨트롤 프로그래밍 수행. World 1 프로그래머로 핵심 주행 전략 코드 개발.',
    role: 'World 1 Programmer',
    team: 'K.F.C.Sirius',
    tags: ['C Coding', 'Block Coding', 'Problem Solving']
  },
  {
    id: 'exp-3',
    year: '2026',
    title: '2026 RoboCup Singapore Open: CoSpace Rescue U12',
    description: '싱가포르 국제 오픈 대회용 자율 로봇 미션 수립 및 디버깅 담당. 대회 실시간 센서 고장 상황 대처 및 실시간 로그 수정.',
    role: 'Lead Debugger',
    team: 'K.F.C.Nova',
    tags: ['Micro Python Coding', 'Teamwork', 'Instruction Making']
  }
];

export const SKILLS: string[] = [
  'C Coding',
  'Micro Python Coding',
  'Block Coding',
  'Robot Building',
  'Problem Solving',
  'Teamwork',
  'PPT Presentation',
  'Instruction Making'
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: '2026 RoboCup Korea Open (CoSpace U12)',
    subtitle: 'Super Team 1st place',
    type: 'award',
    organization: 'RoboCup Korea Committee',
    year: '2026'
  },
  {
    id: 'cert-2',
    title: '2026 RoboCup Singapore Open (CoSpace U12)',
    subtitle: 'Influencer Awards',
    type: 'award',
    organization: 'RoboCup Singapore',
    year: '2026'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Line Tracing Robot',
    description: '컬러 센서를 사용해 정밀하게 검은 선을 추적하며 유기적인 장애물 회피 주행이 가능한 지능형 자율 주행 로봇입니다.',
    fullDescription: '컬러 센서를 장착하여 지상에 그려진 검은 색 경로를 정확하게 추적하는 고성능 자율 주행 라인 트레이서입니다. 좌우 모터 제어 알고리즘과 반사율 차이를 활용하여 곡선 구간에서도 탈선 없이 안정적인 주행을 실현합니다. 추가된 광센서 하드웨어 캘리브레이션 기능으로 조도 변화에 관계없이 일관된 결과값을 출력할 수 있도록 개선하였습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ4lD8hWn_NYS0CNWGJo_Mu2JXeMrakIbTl4Ai3fsuzNLO7epcgg8pv6ZkAiMse38L8T0vJ8Jff17Vk9QaTzw0ajsTW13mupO-Yfn1RCgUsDfDJ0AK7fIXBhL86PCYMC4xq-ZROuiYn838g_CAwDx7GacRNkpcoRz3OlhLJttEhuBwLpKLKahBMpDwfOhpSLrJ_aMGTBtjExzNhov0SctIG-qJ3YBy8shsS7K1QgdW71bqoTxX4pVv3Mu9c_KBoaXi73TKT6kO4mUm',
    tags: ['Color Sensor', 'Motor Control', 'Block Coding'],
    techs: ['RGB Color Sensor', 'DC Geared Motor', 'PWM Speed Control', 'PID Controller Logic'],
    specs: {
      mcu: 'Arduino Uno / Block-based board',
      sensors: ['Dual TCRT5000 Photo-Reflectors', 'Ultrasonic HC-SR04'],
      actuators: ['Dual DC Geared Motors', 'Micro Servo SG90'],
      languages: ['C++', 'Block Programming'],
      achievements: ['Stable speed curves without deviation', 'Dynamic light adaptation calibration scale']
    },
    codeSnippet: `// Line Tracing Sensor Logic Sample
void loop() {
  int valL = analogRead(SENSOR_LEFT);
  int valR = analogRead(SENSOR_RIGHT);

  if (valL < THRESHOLD && valR < THRESHOLD) {
    // Both on black path -> go straight forward
    moveForward(60); 
  } else if (valL >= THRESHOLD && valR < THRESHOLD) {
    // Left drifted -> turn left quickly
    turnLeft(75);
  } else if (valL < THRESHOLD && valR >= THRESHOLD) {
    // Right drifted -> turn right quickly
    turnRight(75);
  } else {
    // Stop or Search algorithm
    findLineBackup();
  }
}`
  },
  {
    id: 'proj-2',
    title: 'Sumo Robot',
    description: '초음파 센서로 인근 장애물 및 적을 포착하고 강력한 DC 구동 시스템을 기반으로 강하게 밀어내는 고출력 서모 로봇입니다.',
    fullDescription: '경기장 격투 및 대인/대기 포착 전략을 수행하기 위한 파워 서모형 기계식 로봇입니다. 초음파 센서를 장착하여 실시간 반경 40cm 탐지 레이더를 구성하였으며, 최적화된 마찰을 위해 특수 고무 바퀴 바디 구조를 커스텀 성형하여 구동축 전달력을 극대화시켰습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9667oKv-G1H3yKV4LbjpVm8oIpbR7dWEfSS3qM4WEcoeaEir0oTKYUZTGasapOkFdxcaO3WgP83FwMbq5Clg0vHke3-5L298BNJI7t0rB0n8fkKj3EKEbmYUHt1keGbY9tJhz_3abYDnKLTCFEQ0L9k_A1Fb49JIgGStZzphTNudBy6qUv76M4MMnZY9xqk4m4OsVc1Vg9WE_UHTt5-s6_aa5LoiMPtunEx68J2103Dr_30JR83NNu4FwdeQvgkf4HOEg1qxngjqW',
    tags: ['Ultrasonic Sensor', 'Motor Power', 'Robot Design'],
    techs: ['Ultrasonic Radar Sweep', 'High Torque DC Motors', 'Ground Friction Tires', 'Bumper Switches'],
    specs: {
      mcu: 'ATmega328P based robust controller',
      sensors: ['HC-SR04 Ultrasonic Sensor', 'Infrared Floor boundary sensors x3'],
      actuators: ['High Torque Metal Geared Motors x2', 'Steel Sweeper Blade'],
      languages: ['C-language / Block logic'],
      achievements: ['Robust defense algorithm against side attacks', 'Bound detection response within 15 milliseconds']
    },
    codeSnippet: `// Sumo Enemy Charge Action Loop
void scanAndDestroy() {
  float distance = readUltrasonic();
  
  // Boundary floor check (Keep inside DoHyo ring limits)
  if (detectRingBorder()) {
    executeEmergencyEvasion();
    return;
  }
  
  if (distance > 0 && distance < 45) {
    // Enemy locked in range -> Trigger Turbo thrust mode
    analogWrite(LEFT_PWM, 255);
    analogWrite(RIGHT_PWM, 255);
    digitalWrite(SPEAKER_BUZZER, HIGH);
  } else {
    // Seek enemy -> Pivot rotate sweep
    analogWrite(LEFT_PWM, 90);
    analogWrite(RIGHT_PWM, -90);
    digitalWrite(SPEAKER_BUZZER, LOW);
  }
}`
  },
  {
    id: 'proj-3',
    title: 'Mission Robot',
    description: '구조 지점을 정확히 수치 계산해내며 정해진 미션을 수행하고 재난을 극복하는 특수 목적형 기구와 코드를 결합한 로봇입니다.',
    fullDescription: 'RoboCup CoSpace Rescue 규격에 맞게 설계된 시뮬레이션 및 다용도 무인 수색 로봇 시나리오를 해결하는 특수 하드웨어 구조를 갖춘 프로젝트입니다. 극한 장애물을 돌파할 수 있는 서스펜션과 매니퓰레이터 기구학 구조를 디자인하고 테스트 로그를 누적하여 완성도 높은 복합 솔루션을 제공합니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtoe905mgpAR5AgJHALuW-0SXguis_-2b2wDxGLmHf4d6SUNiKwewn1uChUp6odN29jm-2JGXiRBvjcc29GAw3OB561Y5nmSGNGIX99L6uECOJ1rWwpmdW6n0GEDTDOsdLxtvHOG2cV_WnOeityrDBWLH_fWVP0wjQHW9xxh81g88za0Q41mzu3pU--ZeHQZ4xCQMOmZGPVrDkcALx0LsFgwxNejaP-bO1RdsnA_nlbI0xp_teUR2Xdn8svfbxd1i2dqtXQWrfpQST',
    tags: ['Mission Strategy', 'Sensor Control', 'Debugging'],
    techs: ['Multi-Sensor Fusion', 'Actuator Arm Kinematics', 'Rescue Simulation CoSpace', 'Telemetry Logs'],
    specs: {
      mcu: 'STM32 Coprocessor engine / Raspberry Pi Pico',
      sensors: ['Gyroscopic Accel (MPU6050)', 'Color Array', 'LIDAR Mini rangefinder'],
      actuators: ['Modular Grabber Arm', '4-Wheel Drive system'],
      languages: ['Python / MicroPython', 'C Code'],
      achievements: ['RoboCup Korea Open Super Team Best Strategy Win', 'Singapore Open high-tier rescue score records']
    },
    codeSnippet: `# CoSpace Rescue Target Navigation Node
def navigate_to_target(target_coords, current_pos):
    # Calculate yaw error via gyro
    target_yaw = calculate_heading(current_pos, target_coords)
    yaw_error = target_yaw - read_gyro_yaw()
    
    # Simple closed-loop heading correction
    if abs(yaw_error) > 5.0:
        adjust_bearing(yaw_error)
    else:
        # Move straight to payload location
        set_motor_power(left=80, right=80)
        
    if reach_target_spot(current_pos, target_coords):
        deploy_collector_payload()`
  },
  {
    id: 'proj-4',
    title: 'Robot Portfolio Web App',
    description: '자신의 로봇 개발 성과 및 대회 수상 경력을 디지털 시각화 및 인터랙티브 인터페이스로 소개하도록 제작된 전용 웹앱입니다.',
    fullDescription: '개발자이자 로봇 기획자로서의 포트폴리오를 효과적으로 전달하기 위한 반응형 웹 어플리케이션입니다. Cyberpunk/HUD 스타일 테마를 기반으로 고대비 계열 폰트 및 모션 트랜지션을 적극 도입하여 사용자가 로봇의 핵심 제어 소프트웨어 허브를 다루는 듯한 높은 몰입감을 연출했습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2v5PZBW0QiyT-BDQmRuNcb4yIZwhGTLb_SqbPTyBWGLpMFYykHTUdRkuWabDjYv2PRDAAmFv-ve_AIpbQSfvuTRFvliVclqQm9EUF-uk24usPGDuC4fQ3kpAOcnza6YQHlNcpZ5MJAuT3mj2QhARKRt2r8qorOwxF2Gvh32iMrA15aCBYcA4zf7s100DuN5dmrbFyodCL1bDwHvFTzb5wRF4pxlw6cKsy60YAquN8fs5bgcrNNAGHf-DkZubSFiPY6thmzgEj1W4N',
    tags: ['Web Design', 'AI Tool', 'Portfolio Design'],
    techs: ['React 19', 'Tailwind CSS v4', 'Motion Animations', 'Lucide React HUD Icons'],
    specs: {
      mcu: 'Cloud Run Vercel Container Server',
      sensors: ['User Engagement Tracker', 'Viewport Resize Observers'],
      actuators: ['Glassmorphic Transitions', 'Interactive Popups with Circuit design'],
      languages: ['TypeScript', 'TSX Engine', 'JSON Metadata'],
      achievements: ['Clean score lighthouse audits', 'Full offline responsive state architecture']
    },
    codeSnippet: `// React Motion Entrance Transition Config
export const slideInVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};`
  }
];
