export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  installCommand: string;
  usageExamples: { command: string; description: string }[];
}

export const tools: Tool[] = [
  {
    id: "1",
    name: "Python",
    description: "A powerful programming language for scripting, automation, and development.",
    category: "Development",
    installCommand: "pkg install python",
    usageExamples: [
      { command: "python --version", description: "Check Python version" },
      { command: "python script.py", description: "Run a Python script" },
      { command: "pip install requests", description: "Install a pip package" },
    ],
  },
  {
    id: "2",
    name: "Git",
    description: "Version control system for tracking code changes and collaboration.",
    category: "Development",
    installCommand: "pkg install git",
    usageExamples: [
      { command: "git clone <url>", description: "Clone a repository" },
      { command: "git status", description: "Check repository status" },
      { command: "git commit -m 'message'", description: "Commit changes" },
    ],
  },
  {
    id: "3",
    name: "Node.js",
    description: "JavaScript runtime for running JS code outside the browser.",
    category: "Development",
    installCommand: "pkg install nodejs",
    usageExamples: [
      { command: "node --version", description: "Check Node.js version" },
      { command: "node app.js", description: "Run a JavaScript file" },
      { command: "npm install express", description: "Install an npm package" },
    ],
  },
  {
    id: "4",
    name: "Vim",
    description: "Powerful terminal-based text editor with extensive customization.",
    category: "Editors",
    installCommand: "pkg install vim",
    usageExamples: [
      { command: "vim file.txt", description: "Open/create a file" },
      { command: ":wq", description: "Save and quit" },
      { command: ":q!", description: "Quit without saving" },
    ],
  },
  {
    id: "5",
    name: "Nano",
    description: "Simple and user-friendly terminal text editor for beginners.",
    category: "Editors",
    installCommand: "pkg install nano",
    usageExamples: [
      { command: "nano file.txt", description: "Open/create a file" },
      { command: "Ctrl+O", description: "Save file" },
      { command: "Ctrl+X", description: "Exit nano" },
    ],
  },
  {
    id: "6",
    name: "OpenSSH",
    description: "Secure shell client for encrypted remote server connections.",
    category: "Networking",
    installCommand: "pkg install openssh",
    usageExamples: [
      { command: "ssh user@host", description: "Connect to a server" },
      { command: "ssh-keygen", description: "Generate SSH keys" },
      { command: "scp file user@host:path", description: "Copy files securely" },
    ],
  },
  {
    id: "7",
    name: "curl",
    description: "Command-line tool for transferring data with URLs.",
    category: "Networking",
    installCommand: "pkg install curl",
    usageExamples: [
      { command: "curl https://example.com", description: "Fetch a webpage" },
      { command: "curl -O <url>", description: "Download a file" },
      { command: "curl -X POST -d 'data' <url>", description: "Send POST request" },
    ],
  },
  {
    id: "8",
    name: "wget",
    description: "Network utility to retrieve files from the web.",
    category: "Networking",
    installCommand: "pkg install wget",
    usageExamples: [
      { command: "wget <url>", description: "Download a file" },
      { command: "wget -c <url>", description: "Resume download" },
      { command: "wget -r <url>", description: "Download recursively" },
    ],
  },
  {
    id: "9",
    name: "FFmpeg",
    description: "Multimedia framework for audio/video processing and conversion.",
    category: "Media",
    installCommand: "pkg install ffmpeg",
    usageExamples: [
      { command: "ffmpeg -i input.mp4 output.mp3", description: "Convert video to audio" },
      { command: "ffmpeg -i input.mp4 -vn audio.mp3", description: "Extract audio" },
      { command: "ffmpeg -i input.mp4 -ss 00:01:00 -t 10 clip.mp4", description: "Cut video clip" },
    ],
  },
  {
    id: "10",
    name: "htop",
    description: "Interactive process viewer and system monitor.",
    category: "System",
    installCommand: "pkg install htop",
    usageExamples: [
      { command: "htop", description: "Launch system monitor" },
      { command: "F9", description: "Kill a process" },
      { command: "F10", description: "Exit htop" },
    ],
  },
];

export const toolCategories = ["All", "Development", "Editors", "Networking", "Media", "System"];

export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id);
}

export function searchTools(query: string, category: string = "All"): Tool[] {
  let filtered = tools;
  
  if (category !== "All") {
    filtered = filtered.filter((t) => t.category === category);
  }
  
  if (query.trim()) {
    const lowerQuery = query.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.name.toLowerCase().includes(lowerQuery) ||
        t.description.toLowerCase().includes(lowerQuery)
    );
  }
  
  return filtered;
}
