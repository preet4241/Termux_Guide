export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  command?: string;
  output?: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedTime: string;
  steps: TutorialStep[];
}

export interface TutorialCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  tutorialCount: number;
}

export const categories: TutorialCategory[] = [
  {
    id: "basics",
    name: "Basics",
    description: "Get started with Termux fundamentals",
    icon: "terminal",
    tutorialCount: 3,
  },
  {
    id: "networking",
    name: "Networking",
    description: "Network tools and commands",
    icon: "wifi",
    tutorialCount: 2,
  },
  {
    id: "package-management",
    name: "Package Management",
    description: "Install and manage packages",
    icon: "package",
    tutorialCount: 2,
  },
  {
    id: "file-system",
    name: "File System",
    description: "Navigate and manage files",
    icon: "folder",
    tutorialCount: 2,
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Advanced techniques and scripting",
    icon: "code",
    tutorialCount: 1,
  },
];

export const tutorials: Tutorial[] = [
  {
    id: "1",
    title: "Your First Termux Commands",
    description: "Learn the essential commands every Termux user should know",
    category: "basics",
    difficulty: "beginner",
    estimatedTime: "5 min",
    steps: [
      {
        id: "1-1",
        title: "Update Package List",
        description: "First, update your package list to ensure you have access to the latest packages.",
        command: "pkg update",
        output: "Hit:1 https://packages.termux.dev/apt/termux-main stable InRelease\nReading package lists... Done",
      },
      {
        id: "1-2",
        title: "Upgrade Installed Packages",
        description: "Upgrade all installed packages to their latest versions.",
        command: "pkg upgrade",
        output: "Reading package lists... Done\nCalculating upgrade... Done\n0 upgraded, 0 newly installed...",
      },
      {
        id: "1-3",
        title: "Check Current Directory",
        description: "Use pwd to print your current working directory.",
        command: "pwd",
        output: "/data/data/com.termux/files/home",
      },
      {
        id: "1-4",
        title: "List Files",
        description: "List files and directories in your current location.",
        command: "ls -la",
        output: "total 0\ndrwx------ 2 u0_a123 u0_a123 4096 Jan 01 12:00 .\ndrwx------ 3 u0_a123 u0_a123 4096 Jan 01 12:00 ..",
      },
    ],
  },
  {
    id: "2",
    title: "Storage Access Setup",
    description: "Configure Termux to access your device storage",
    category: "basics",
    difficulty: "beginner",
    estimatedTime: "3 min",
    steps: [
      {
        id: "2-1",
        title: "Request Storage Permission",
        description: "Grant Termux access to your device's shared storage.",
        command: "termux-setup-storage",
        output: "(A permission dialog will appear - tap Allow)",
      },
      {
        id: "2-2",
        title: "Navigate to Storage",
        description: "Access your device's shared storage directory.",
        command: "cd ~/storage/shared",
      },
      {
        id: "2-3",
        title: "List Storage Contents",
        description: "View the contents of your shared storage.",
        command: "ls",
        output: "Alarms  DCIM  Documents  Download  Movies  Music  Pictures  Ringtones",
      },
    ],
  },
  {
    id: "3",
    title: "Text Editing with Nano",
    description: "Learn to edit text files using the nano editor",
    category: "basics",
    difficulty: "beginner",
    estimatedTime: "8 min",
    steps: [
      {
        id: "3-1",
        title: "Install Nano",
        description: "Install the nano text editor.",
        command: "pkg install nano",
      },
      {
        id: "3-2",
        title: "Create a New File",
        description: "Open nano to create a new file.",
        command: "nano myfile.txt",
      },
      {
        id: "3-3",
        title: "Save and Exit",
        description: "Press Ctrl+X to exit, Y to confirm save, Enter to confirm filename.",
        command: "# Press: Ctrl+X, then Y, then Enter",
      },
    ],
  },
  {
    id: "4",
    title: "Network Diagnostics",
    description: "Check network connectivity and diagnose issues",
    category: "networking",
    difficulty: "intermediate",
    estimatedTime: "10 min",
    steps: [
      {
        id: "4-1",
        title: "Install Network Tools",
        description: "Install essential networking utilities.",
        command: "pkg install net-tools dnsutils",
      },
      {
        id: "4-2",
        title: "Check IP Address",
        description: "View your device's network interfaces and IP addresses.",
        command: "ifconfig",
        output: "wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>\n        inet 192.168.1.100  netmask 255.255.255.0",
      },
      {
        id: "4-3",
        title: "Ping a Server",
        description: "Test connectivity to a remote server.",
        command: "ping -c 4 google.com",
        output: "PING google.com (142.250.xxx.xxx): 56 data bytes\n64 bytes from 142.250.xxx.xxx: seq=0 ttl=117 time=12.3 ms",
      },
      {
        id: "4-4",
        title: "DNS Lookup",
        description: "Perform a DNS lookup to resolve domain names.",
        command: "nslookup google.com",
        output: "Server:    8.8.8.8\nAddress:   8.8.8.8#53\n\nName:      google.com\nAddress:   142.250.xxx.xxx",
      },
    ],
  },
  {
    id: "5",
    title: "SSH Connections",
    description: "Connect to remote servers securely via SSH",
    category: "networking",
    difficulty: "intermediate",
    estimatedTime: "15 min",
    steps: [
      {
        id: "5-1",
        title: "Install OpenSSH",
        description: "Install the SSH client for secure remote connections.",
        command: "pkg install openssh",
      },
      {
        id: "5-2",
        title: "Generate SSH Keys",
        description: "Create a new SSH key pair for authentication.",
        command: "ssh-keygen -t rsa -b 4096",
        output: "Generating public/private rsa key pair.\nEnter file in which to save the key...",
      },
      {
        id: "5-3",
        title: "Connect to Server",
        description: "Connect to a remote server using SSH.",
        command: "ssh user@hostname",
        output: "The authenticity of host 'hostname' can't be established...",
      },
    ],
  },
  {
    id: "6",
    title: "Package Management Essentials",
    description: "Master the pkg command for managing packages",
    category: "package-management",
    difficulty: "beginner",
    estimatedTime: "7 min",
    steps: [
      {
        id: "6-1",
        title: "Search for Packages",
        description: "Search the repository for available packages.",
        command: "pkg search python",
        output: "python/stable 3.11.x arm\n  Python programming language",
      },
      {
        id: "6-2",
        title: "Show Package Info",
        description: "Display detailed information about a package.",
        command: "pkg show python",
        output: "Package: python\nVersion: 3.11.x\nDescription: Python programming language",
      },
      {
        id: "6-3",
        title: "Install a Package",
        description: "Install a package from the repository.",
        command: "pkg install python",
      },
      {
        id: "6-4",
        title: "Remove a Package",
        description: "Uninstall a package you no longer need.",
        command: "pkg uninstall python",
      },
    ],
  },
  {
    id: "7",
    title: "Installing Python & pip",
    description: "Set up Python development environment",
    category: "package-management",
    difficulty: "beginner",
    estimatedTime: "5 min",
    steps: [
      {
        id: "7-1",
        title: "Install Python",
        description: "Install the Python programming language.",
        command: "pkg install python",
      },
      {
        id: "7-2",
        title: "Verify Installation",
        description: "Check that Python is installed correctly.",
        command: "python --version",
        output: "Python 3.11.x",
      },
      {
        id: "7-3",
        title: "Install pip Packages",
        description: "Use pip to install Python libraries.",
        command: "pip install requests",
        output: "Successfully installed requests-2.x.x",
      },
    ],
  },
  {
    id: "8",
    title: "File Navigation Mastery",
    description: "Navigate the file system like a pro",
    category: "file-system",
    difficulty: "beginner",
    estimatedTime: "8 min",
    steps: [
      {
        id: "8-1",
        title: "Change Directory",
        description: "Navigate to different directories.",
        command: "cd /sdcard",
      },
      {
        id: "8-2",
        title: "Go to Home",
        description: "Return to your home directory.",
        command: "cd ~",
      },
      {
        id: "8-3",
        title: "Create Directory",
        description: "Create a new directory.",
        command: "mkdir myproject",
      },
      {
        id: "8-4",
        title: "Copy Files",
        description: "Copy files from one location to another.",
        command: "cp source.txt destination.txt",
      },
      {
        id: "8-5",
        title: "Move Files",
        description: "Move or rename files.",
        command: "mv oldname.txt newname.txt",
      },
    ],
  },
  {
    id: "9",
    title: "File Permissions",
    description: "Understand and modify file permissions",
    category: "file-system",
    difficulty: "intermediate",
    estimatedTime: "10 min",
    steps: [
      {
        id: "9-1",
        title: "View Permissions",
        description: "Check the permissions of files and directories.",
        command: "ls -l",
        output: "-rw-r--r-- 1 user user 1024 Jan 01 12:00 file.txt",
      },
      {
        id: "9-2",
        title: "Make Executable",
        description: "Make a script file executable.",
        command: "chmod +x script.sh",
      },
      {
        id: "9-3",
        title: "Set Numeric Permissions",
        description: "Set specific permissions using numeric mode.",
        command: "chmod 755 script.sh",
      },
    ],
  },
  {
    id: "10",
    title: "Bash Scripting Basics",
    description: "Create and run your first bash scripts",
    category: "advanced",
    difficulty: "advanced",
    estimatedTime: "20 min",
    steps: [
      {
        id: "10-1",
        title: "Create Script File",
        description: "Create a new bash script file.",
        command: "nano myscript.sh",
      },
      {
        id: "10-2",
        title: "Add Shebang",
        description: "Add the shebang line at the top of your script.",
        command: "#!/data/data/com.termux/files/usr/bin/bash",
      },
      {
        id: "10-3",
        title: "Write Your Script",
        description: "Add commands to your script.",
        command: 'echo "Hello, Termux!"',
      },
      {
        id: "10-4",
        title: "Make Executable",
        description: "Give your script execute permissions.",
        command: "chmod +x myscript.sh",
      },
      {
        id: "10-5",
        title: "Run Script",
        description: "Execute your script.",
        command: "./myscript.sh",
        output: "Hello, Termux!",
      },
    ],
  },
];

export function getTutorialsByCategory(categoryId: string): Tutorial[] {
  return tutorials.filter((t) => t.category === categoryId);
}

export function getTutorialById(id: string): Tutorial | undefined {
  return tutorials.find((t) => t.id === id);
}
