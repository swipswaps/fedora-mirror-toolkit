import { type Directory } from './types';

export const fileSystemData: Directory = {
  type: 'directory',
  name: 'fedora_mirror_toolkit',
  children: [
    {
      type: 'file',
      name: 'README.md',
      language: 'markdown',
      content: `# Fedora Mirror Toolkit

A collection of scripts and configurations to create, manage, and connect to various types of screen and application mirrors on a Fedora system. This toolkit turns your Fedora machine into a robust streaming server, managed by clean, modern command-line tools and integrated with systemd for reliability.

## Core Concepts

- **Instance**: A single, named configuration for a mirror. For example, you might have an instance named \`dev_stream\` for work and another named \`game_capture\` for play. Each instance has its own settings.
- **Mode**: The technology used for mirroring. The toolkit supports three modes: \`ffmpeg_srt\` (high-performance video), \`xpra_desktop\` (interactive remote desktop), and \`xpra_app\` (single app forwarding).
- **Systemd Service**: Each instance runs as a dedicated \`systemd --user\` service, ensuring it can run reliably in the background and start automatically on login.

## Features

- **Multiple Modes**: Supports \`ffmpeg_srt\`, \`xpra_desktop\`, and \`xpra_app\`.
- **Systemd Integration**: Manages mirror instances as robust systemd user services.
- **Powerful CLI**: A Python-based command-line interface for all management tasks.
- **Interactive Setup**: A guided wizard to install dependencies and create your first instance.
- **Watchdog Supervisor**: Ensures mirror instances are automatically restarted if they crash.
- **Legacy GUI**: A simple Tkinter GUI is provided for basic management.

---

## User Guide

### 1. Installation & Setup

The easiest way to get started is with the interactive setup wizard.

1.  Clone the repository:
    \`git clone <repository_url> && cd fedora_mirror_toolkit\`

2.  Make the setup script executable:
    \`chmod +x interactive_setup_mirror.sh\`

3.  Run the wizard. It will prompt for your password to install system dependencies (\`ffmpeg\`, \`xpra\`, etc.) and then set up the required directories and the systemd service template.
    \`./interactive_setup_mirror.sh\`

Follow the prompts. The script will handle everything from dependency installation to copying the systemd service file.

### 2. Creating a Mirror Instance

At the end of the setup script, you'll be prompted to create your first instance. You can also create new instances at any time using the CLI.

The command is: \`python3 src/cli.py create <instance_name> --mode <mode> [options...]\`

**Example 1: Create a high-performance video stream**
This is ideal for screen sharing, streaming, or gameplay capture. It uses the Secure Reliable Transport (SRT) protocol.

\`python3 src/cli.py create main_stream --mode ffmpeg_srt --ip 192.168.1.100 --srt-port 9000 --srt-passphrase "a_very_secret_phrase"\`

**Example 2: Create an interactive remote desktop**
This gives you a full, remote graphical desktop session that you can connect to from another machine.

\`python3 src/cli.py create remote_desk --mode xpra_desktop --xpra-port 14501\`

### 3. Managing Instances

Once created, you can manage your instances using the CLI.

-   **List all instances and their status:**
    \`python3 src/cli.py list\`
    > Output: \`- main_stream (status: inactive, disabled)\`
    > \`- remote_desk (status: inactive, disabled)\`

-   **Start, Stop, and Restart an instance:**
    \`python3 src/cli.py start main_stream\`
    \`python3 src/cli.py stop main_stream\`
    \`python3 src/cli.py restart main_stream\`

-   **Enable an instance to start automatically on login:**
    \`python3 src/cli.py enable main_stream\`

-   **Disable auto-start:**
    \`python3 src/cli.py disable main_stream\`

### 4. Connecting to Your Mirror

-   **From the Server (Toolkit Helpers)**: You can use the built-in \`connect\` command to launch a local client for testing.
    \`python3 src/cli.py connect main_stream\`

-   **From a Client Machine (Manual Connection)**:
    -   **For \`ffmpeg_srt\`**: You need a player that supports SRT, like \`ffplay\` or VLC. The server *calls* the client, so the client must be listening first.
        \`ffplay -i "srt://0.0.0.0:9000?mode=listener&passphrase=a_very_secret_phrase"\`

    -   **For \`xpra\`**: Use the Xpra client to attach to the server.
        \`xpra attach tcp:192.168.1.100:14501\`

### 5. Troubleshooting

-   **Check the logs**:
    -   To see the most recent logs: \`python3 src/cli.py logs main_stream\`
    -   To follow logs in real-time: \`python3 src/cli.py logs main_stream --follow\`

-   **Run a connectivity test**:
    This script checks if the service is running and if the correct network ports are open.
    \`./test_connectivity.sh main_stream\`

### 6. Deleting an Instance

This is a destructive action that will stop, disable, and permanently delete the instance's configuration file.

\`python3 src/cli.py delete main_stream\`

---

## How It Works: A Look Under the Hood

The toolkit has a layered architecture for reliability:

1.  **Systemd (\`mirror@.service\`)**: The OS service manager. Its only job is to start/stop the \`watchdog.py\` script for a given instance. If the watchdog itself crashes, systemd restarts it.
2.  **Watchdog (\`watchdog.py\`)**: A Python supervisor. It starts the \`start_instance.sh\` script, monitors it, and restarts it with an exponential backoff if it fails. It also captures all log output.
3.  **Dispatcher (\`start_instance.sh\`)**: A simple shell script that reads the \`MODE\` from the instance's \`.env\` file and executes the appropriate specialized script.
4.  **Mode Scripts (\`start_ffmpeg_srt.sh\`, \`start_xpra_mode.sh\`)**: These are the final scripts that actually run \`ffmpeg\` or \`xpra\` with the correct parameters from the \`.env\` file.`,
      explanation: `### AI-Powered Explanation: README.md

**Primary Purpose:**
This file serves as the comprehensive user manual for the Fedora Mirror Toolkit. It has been structured to guide a user from zero knowledge to proficiently using the toolkit for creating, managing, and troubleshooting mirror instances. It acts as both a quick-start guide and a detailed reference.

**Key Sections & Logic:**

1.  **High-Level Introduction**:
    *   **Core Concepts**: This section immediately defines the key terms (\`Instance\`, \`Mode\`, \`Systemd Service\`) to establish a shared vocabulary, preventing user confusion.
    *   **Features**: Provides a quick, scannable list of the toolkit's capabilities, similar to the original README, to sell the project's value.

2.  **User Guide**: This is the core of the document, structured as a step-by-step tutorial.
    *   **Installation & Setup**: Provides clear, numbered steps for the initial setup, focusing on the user-friendly \`interactive_setup_mirror.sh\` wizard.
    *   **Creating an Instance**: Goes beyond just mentioning the command. It provides two distinct, practical examples (\`ffmpeg_srt\` for video streaming, \`xpra_desktop\` for remote work) that cover the primary use cases and show how different options are used.
    *   **Managing Instances**: Systematically lists the core lifecycle commands (\`list\`, \`start\`, \`stop\`, \`enable\`, \`disable\`) with simple examples, covering the day-to-day workflow.
    *   **Connecting to Your Mirror**: Crucially, this section explains the client-side actions required to actually *view* the mirror, a vital piece of information missing from a simple quick-start. It explains the difference between connecting to SRT and Xpra.
    *   **Troubleshooting**: Empowers the user by showing them the primary tools for self-service problem-solving: checking logs (\`logs\` command) and running diagnostics (\`test_connectivity.sh\`).
    *   **Deleting an Instance**: Documents the destructive but necessary \`delete\` command, ensuring users know how to clean up instances.

3.  **Deeper Dive (\`How It Works\`)**:
    *   This section provides a simplified overview of the toolkit's layered architecture. By explaining the roles of \`systemd\`, the \`watchdog\`, and the various scripts, it gives advanced users the context they need to understand the system's behavior and reliability.

**Interaction with Other Files:**
*   It is the primary documentation and references nearly every user-facing script in the repository: \`interactive_setup_mirror.sh\`, \`src/cli.py\`, and \`test_connectivity.sh\`. It explains the *purpose* of these scripts from a user's perspective.

**Overall Role:**
Compared to a basic README, this file has been elevated to a full-fledged **user guide**. Its structure is intuitive, following the natural lifecycle of a user's interaction with the software: install, create, manage, connect, troubleshoot, and delete. This makes the project significantly more accessible and reduces the learning curve for new users.`
    },
    {
        type: 'file',
        name: 'requirements.txt',
        language: 'plaintext',
        content: `# requirements.txt
psutil
PyGObject
systemd-python
Click
python-dotenv`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: requirements.txt

**Primary Purpose:**
This file lists all the third-party Python libraries that the Fedora Mirror Toolkit depends on to function correctly. It allows for a simple, automated installation of these dependencies using a package manager like \`pip\`.

**Key Libraries & Their Roles:**

*   **\`psutil\`**: A cross-platform library for retrieving information on running processes and system utilization. It's likely used by the \`client_manager.py\` to check if client processes (like \`ffplay\` or \`xpra\`) are already running, preventing duplicate connections.

*   **\`PyGObject\`**: Provides Python bindings for GObject-based libraries such as GTK, GStreamer, etc. This is essential for interacting with system-level components, particularly for the \`ffmpeg_srt\` mode which leverages GStreamer for efficient screen capture.

*   **\`systemd-python\`**: This library provides Python bindings for \`systemd\`, allowing the toolkit to interact with the systemd journal for logging (\`log_viewer.py\`) and potentially for more direct service management than just calling \`systemctl\` as a subprocess.

*   **\`Click\`**: A powerful and user-friendly library for creating command-line interfaces (CLIs). It is the backbone of \`src/cli.py\`, handling all command parsing, argument validation, and help text generation.

*   **\`python-dotenv\`**: A utility to load environment variables from \`.env\` files. While the scripts primarily use \`source\`, the Python backend (\`config_manager.py\`) uses this for robustly parsing the instance configuration files.

**Interaction with Other Files:**
*   It is directly read and used by the \`interactive_setup_mirror.sh\` script during the initial setup process. The command \`python3 -m pip install -r "$REPO_DIR/requirements.txt"\` executes the installation.

**Overall Role:**
This file is fundamental to the project's reproducibility and ease of installation. It precisely defines the Python environment, ensuring that any user can set up the required dependencies with a single command, avoiding "it works on my machine" problems.`
    },
    {
        type: 'file',
        name: 'mirror.env.example',
        language: 'bash',
        content: `# mirror.env.example
# Configuration for a mirror instance. Copy this to ~/.config/mirror/<instance_name>.env

# -- General Settings --
# MODE: The streaming mode to use.
# Options: "ffmpeg_srt", "xpra_desktop", "xpra_app"
MODE="ffmpeg_srt"

# CONNECT_ON_START: If "true", the client will attempt to auto-connect when the service is started via the GUI or CLI.
# Options: "true", "false"
CONNECT_ON_START="false"


# -- ffmpeg_srt Mode Settings --
# Used when MODE="ffmpeg_srt"
SRT_DEST_IP="127.0.0.1"
SRT_DEST_PORT="9999"
SRT_PASSPHRASE="secret-passphrase"
# Optional: Specify display to capture, e.g., ":0.0"
DISPLAY_SOURCE=":0"
# Optional: Set a specific video resolution
VIDEO_RESOLUTION="1920x1080"
# Optional: Set a target framerate
FRAMERATE="30"


# -- Xpra Mode Settings --
# Used when MODE="xpra_desktop" or "xpra_app"
XPRA_PORT="14500"

# -- xpra_app Mode Specific Settings --
# Used only when MODE="xpra_app"
# The command for the application to launch, e.g., "firefox" or "gnome-terminal"
APP_NAME="firefox"`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: mirror.env.example

**Primary Purpose:**
This file serves as a template and documentation for all possible configuration options for a mirror instance. Users are meant to copy this file, rename it (e.g., to \`my-stream.env\`), place it in \`~/.config/mirror/\`, and customize the values to create a new instance.

**Key Sections & Logic:**

1.  **General Settings**:
    *   \`MODE\`: This is the most critical variable. It acts as a switch that determines the entire behavior of the instance, dictating which scripts and commands are ultimately run. The comments clearly list the valid options.
    *   \`CONNECT_ON_START\`: A quality-of-life feature that allows for automatically launching the viewing client when an instance is started, useful for dedicated streaming setups.

2.  **Mode-Specific Settings**: The file is cleanly divided into sections for each mode. This prevents confusion, as users only need to care about the variables relevant to the \`MODE\` they have chosen.
    *   **\`ffmpeg_srt\` Settings**: Exposes all the parameters needed to configure an SRT stream, such as the destination IP/port, the security passphrase, and performance-tuning options like resolution and framerate.
    *   **\`Xpra\` Settings**: Provides the port for Xpra sessions.
    *   **\`xpra_app\` Settings**: Contains the \`APP_NAME\` variable, which is only used in this specific sub-mode to define which application to forward.

**Interaction with Other Files:**
*   It is **read by almost every executable part of the toolkit**.
    *   \`watchdog.py\`: Loads the file to pass the environment to its child process.
    *   \`start_instance.sh\`: Sources the file to read the \`MODE\` variable.
    *   The \`start_...sh\` scripts: Inherit the environment and use the variables to construct their commands.
    *   \`gui.py\` & \`src/client_manager.py\`: Read the file to get connection details (\`IP\`, \`PORT\`, etc.) for the \`connect\` feature.
    *   \`src/config_manager.py\`: The Python module responsible for creating, reading, and validating these files.

**Overall Role:**
The \`.env\` file is the "brain" of each individual instance. It encapsulates all the configuration in one place, allowing for a highly declarative and decoupled system. By changing variables in this file, users can fundamentally alter the behavior of an instance without touching any of the core scripts.`
    },
    {
      type: 'file',
      name: 'interactive_setup_mirror.sh',
      language: 'bash',
      // FIX: Escaped backticks in template literal
      content: `#!/bin/bash
# interactive_setup_mirror.sh

REPO_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"
CONFIG_DIR="$HOME/.config/mirror"
SYSTEMD_USER_DIR="$HOME/.config/systemd/user"
SERVICE_TEMPLATE="mirror@.service"
CLI_PATH="$REPO_DIR/src/cli.py"

echo "📂 Fedora Mirror Toolkit: Initial Setup & Instance Creation Wizard"
echo "----------------------------------------------------"

# 1. Install dependencies
echo "Installing DNF and Python dependencies..."
sudo dnf install -y ffmpeg xpra gstreamer1* python3-systemd python3-tk || { echo "ERROR: Failed to install dnf packages."; exit 1; }
python3 -m pip install -r "$REPO_DIR/requirements.txt" || { echo "ERROR: Failed to install Python packages."; exit 1; }
echo "Dependencies installed."

# 2. Create configuration directory
echo "Creating instance configuration directory: $CONFIG_DIR"
mkdir -p "$CONFIG_DIR" || { echo "ERROR: Failed to create config directory."; exit 1; }

# 3. Install Systemd user service template
echo "Installing systemd user service template..."
mkdir -p "$SYSTEMD_USER_DIR" || { echo "ERROR: Failed to create systemd user directory."; exit 1; }
cp "$REPO_DIR/systemd/$SERVICE_TEMPLATE" "$SYSTEMD_USER_DIR/$SERVICE_TEMPLATE" || { echo "ERROR: Failed to copy service template."; exit 1; }
systemctl --user daemon-reload || { echo "ERROR: Failed to reload systemd daemon."; exit 1; }
echo "Systemd user service template '$SERVICE_TEMPLATE' installed."

# 4. Ensure CLI script is executable
chmod +x "$CLI_PATH" || { echo "ERROR: Failed to set executable permission for CLI script."; exit 1; }
echo "CLI script is executable."

echo ""
echo "----------------------------------------------------"
echo "Would you like to create a new mirror instance now? (yes/no)"
read -p "Your choice: " create_new_instance_choice

if [[ "$create_new_instance_choice" == "yes" || "$create_new_instance_choice" == "y" ]]; then
    echo ""
    echo "--- New Instance Creation ---"
    read -p "Enter instance name (e.g., my-stream): " instance_name

    echo "Choose streaming mode:"
    echo "  1) ffmpeg_srt (full desktop mirroring with video+audio)"
    echo "  2) xpra_desktop (interactive remote desktop session)"
    echo "  3) xpra_app (single app forwarding)"
    read -p "Enter mode number (1-3): " mode_choice

    mode_arg=""
    case $mode_choice in
        1) mode_arg="ffmpeg_srt";;
        2) mode_arg="xpra_desktop";;
        3) mode_arg="xpra_app";;
        *) echo "Invalid mode choice. Exiting instance creation."; exit 1;;
    esac

    cli_cmd=("python3" "$CLI_PATH" "create" "$instance_name" "--mode" "$mode_arg")

    if [[ "$mode_arg" == "ffmpeg_srt" ]]; then
        read -p "Destination IP (e.g., 127.0.0.1): " ip_arg
        read -p "SRT Port (default 9999): " srt_port_arg
        read -s -p "SRT Passphrase: " srt_passphrase_arg
        echo "" # Newline after password prompt

        cli_cmd+=("--ip" "$ip_arg")
        [ -n "$srt_port_arg" ] && cli_cmd+=("--srt-port" "$srt_port_arg")
        [ -n "$srt_passphrase_arg" ] && cli_cmd+=("--srt-passphrase" "$srt_passphrase_arg")

    elif [[ "$mode_arg" == "xpra_desktop" || "$mode_arg" == "xpra_app" ]]; then
        read -p "Xpra Port (default 14500): " xpra_port_arg
        [ -n "$xpra_port_arg" ] && cli_cmd+=("--xpra-port" "$xpra_port_arg")

        if [[ "$mode_arg" == "xpra_app" ]]; then
            read -p "Application Name (e.g., firefox): " app_name_arg
            [ -n "$app_name_arg" ] && cli_cmd+=("--app-name" "$app_name_arg")
        fi
    fi

    read -p "Auto-connect client when service starts? (yes/no) [no]: " auto_connect_choice
    if [[ "$auto_connect_choice" == "yes" || "$auto_connect_choice" == "y" ]]; then
        cli_cmd+=("--connect-on-start")
    fi

    echo ""
    echo "Running: \${cli_cmd[@]}"
    "\${cli_cmd[@]}" || { echo "ERROR: Failed to create instance via CLI."; exit 1; }
else
    echo "Skipping instance creation for now."
fi

echo ""
echo "Setup complete! You can now manage instances using the CLI:"
echo "  e.g., 'python3 $CLI_PATH list'"
echo "  e.g., 'python3 $CLI_PATH start <instance_name>'"`,
      // FIX: Escaped backticks in template literal
      explanation: `### AI-Powered Explanation: interactive_setup_mirror.sh

**Primary Purpose:**
This script is a user-friendly, interactive wizard designed to handle the complete initial setup of the Fedora Mirror Toolkit. It automates all the necessary steps, from installing dependencies to creating the first mirror instance, ensuring a smooth onboarding experience for the user.

**Key Logic & Workflow:**

1.  **Environment Setup**: It first defines key directory paths (\`CONFIG_DIR\`, \`SYSTEMD_USER_DIR\`) based on the user's home directory, ensuring a clean, user-specific installation.

2.  **Dependency Installation**:
    *   It uses the system's package manager (\`dnf\`) to install essential system-level packages like \`ffmpeg\`, \`xpra\`, and Python libraries required for systemd and GUI interaction.
    *   It then uses \`pip\` to install Python-specific dependencies listed in \`requirements.txt\`.
    *   Error handling (\`|| { ...; exit 1; }\`) is used to halt the script immediately if any installation fails.

3.  **Directory and File Setup**:
    *   It creates the configuration directory (\`~/.config/mirror\`) where all instance \`.env\` files will be stored.
    *   It copies the \`mirror@.service\` template into the user's systemd directory (\`~/.config/systemd/user\`). This is a crucial step for enabling systemd to manage the mirror instances.
    *   It runs \`systemctl --user daemon-reload\` to make systemd aware of the new service template.

4.  **Interactive Instance Creation**:
    *   After the core setup is complete, it prompts the user if they want to create a new instance right away.
    *   If the user agrees, it gathers all the necessary information (instance name, mode, IP, port, etc.) through a series of \`read\` prompts.
    *   **Crucially, it delegates the complex validation and file-writing logic to the more robust Python backend (\`src/cli.py\`).** This is a smart design choice, keeping the shell script focused on setup and user interaction.

**Interaction with Other Files:**
*   **Reads from**: \`requirements.txt\`, \`systemd/mirror@.service\`.
*   **Executes**: \`src/cli.py\` to perform the actual instance creation.
*   **Writes to**: The user's file system, creating directories and copying the systemd template.

**Overall Role:**
This script is the main entry point for new users. It acts as an installer and a configuration wizard, abstracting away the manual steps required to get the toolkit running. Its delegation of instance creation to the Python CLI promotes code reuse and reliability.`
    },
     {
      type: 'file',
      name: 'start_instance.sh',
      language: 'bash',
      content: `#!/bin/bash
# start_instance.sh
# This script is called by watchdog.py and is responsible for launching the correct mirror mode.

ENV_FILE="$1"
if [ -z "$ENV_FILE" ] || [ ! -f "$ENV_FILE" ]; then
    echo "ERROR: Environment file not provided or not found." >&2
    exit 1
fi

# Source the environment file to load variables into this script's environment
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"

echo "--- Starting Instance ---"
echo "Mode: $MODE"
echo "Timestamp: $(date)"

case "$MODE" in
    ffmpeg_srt)
        exec "$SCRIPT_DIR/start_ffmpeg_srt.sh"
        ;;
    xpra_desktop)
        exec "$SCRIPT_DIR/start_xpra_mode.sh"
        ;;
    xpra_app)
        exec "$SCRIPT_DIR/start_xpra_mode.sh"
        ;;
    *)
        echo "ERROR: Unknown MODE '$MODE' specified in $ENV_FILE" >&2
        exit 1
        ;;
esac`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: start_instance.sh

**Primary Purpose:**
This script acts as a central dispatcher or router. It is not responsible for any specific mirroring technology itself. Instead, its one job is to read the \`MODE\` variable from the instance's \`.env\` file and then execute the correct, more specialized script (\`start_ffmpeg_srt.sh\` or \`start_xpra_mode.sh\`).

**Key Logic & Workflow:**

1.  **Argument Validation**: It first checks that it has been given a path to an environment file as its first argument. This is a critical guardrail, as the script is useless without it.

2.  **Configuration Loading**: It uses the shell built-in \`source\` command to load the variables from the provided \`.env\` file into its own environment. This makes variables like \`MODE\`, \`XPRA_PORT\`, etc., available to this script and any child processes it launches.

3.  **Mode-Based Routing**: The core of the script is a \`case\` statement (similar to a "switch" in other languages). It inspects the value of the \`$MODE\` variable.
    *   If \`MODE\` is \`ffmpeg_srt\`, it uses \`exec\` to replace its own process with the \`start_ffmpeg_srt.sh\` script.
    *   If \`MODE\` is \`xpra_desktop\` or \`xpra_app\`, it executes \`start_xpra_mode.sh\`.
    *   If \`MODE\` is anything else, it prints an error and exits.

4.  **Use of \`exec\`**: The use of \`exec\` is important. It causes the new script to take over the current process ID. This simplifies process management for the parent \`watchdog.py\`, which only has to manage a single child process tree, regardless of which mode is running.

**Interaction with Other Files:**
*   **Launched by**: \`watchdog.py\`, which passes the path to the instance's \`.env\` file.
*   **Reads**: The instance-specific \`.env\` file.
*   **Executes**: Either \`start_ffmpeg_srt.sh\` or \`start_xpra_mode.sh\`.

**Overall Role:**
This script provides a crucial layer of abstraction. It decouples the generic process supervisor (\`watchdog.py\`) from the specific implementation details of each mirroring mode. The watchdog doesn't need to know anything about ffmpeg or xpra; it only needs to know how to run \`start_instance.sh\`. This makes the system modular and easier to extend with new modes in the future.`
    },
    {
      type: 'file',
      name: 'start_ffmpeg_srt.sh',
      language: 'bash',
      content: `#!/bin/bash
# start_ffmpeg_srt.sh
# Starts a full desktop mirror using FFmpeg and GStreamer, streaming via SRT.
# This script is executed by start_instance.sh and inherits its environment variables.

echo "Starting ffmpeg_srt mode..."

# Set defaults if variables are not provided in the env file
: "\${DISPLAY_SOURCE:=:0}"
: "\${VIDEO_RESOLUTION:=1920x1080}"
: "\${FRAMERATE:=30}"
: "\${SRT_DEST_IP:=127.0.0.1}"
: "\${SRT_DEST_PORT:=9999}"
: "\${SRT_PASSPHRASE:=secret}"

# Construct the SRT URI. This script acts as the 'caller', connecting to a listening client.
SRT_URI="srt://\${SRT_DEST_IP}:\${SRT_DEST_PORT}?mode=caller&passphrase=\${SRT_PASSPHRASE}"

echo "Display Source: \${DISPLAY_SOURCE}"
echo "Resolution: \${VIDEO_RESOLUTION}"
echo "Framerate: \${FRAMERATE}"
echo "Streaming to: srt://\${SRT_DEST_IP}:\${SRT_DEST_PORT}"

# Use GStreamer to capture the screen and pipe to FFmpeg for encoding and streaming
# This combination is often more performant and stable on Fedora than FFmpeg's built-in x11grab.
gst-launch-1.0 ximagesrc display-name=\${DISPLAY_SOURCE} use-damage=0 ! \\
video/x-raw,framerate=\${FRAMERATE}/1,width=\${VIDEO_RESOLUTION%x*},height=\${VIDEO_RESOLUTION#*x} ! videoconvert ! \\
queue ! vp8enc deadline=1 cpu-used=8 threads=4 ! \\
rtpvp8pay ! fdsink | \\
ffmpeg -re -i pipe:0 -an \\
-vcodec copy -f mpegts -muxdelay 0.1 \\
"\${SRT_URI}"

echo "FFmpeg/GStreamer process exited with status $?."`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: start_ffmpeg_srt.sh

**Primary Purpose:**
This script implements the high-performance, video-only desktop streaming mode. It uses a powerful combination of GStreamer for screen capture and FFmpeg for streaming via the Secure Reliable Transport (SRT) protocol.

**Key Logic & Workflow:**

1.  **Configuration with Defaults**: It uses the \`\${VAR:=default}\` syntax to ensure that all necessary environment variables (\`DISPLAY_SOURCE\`, \`FRAMERATE\`, etc.) have a value, even if they weren't specified in the \`.env\` file. This makes the script more resilient.

2.  **SRT URI Construction**: It builds the full SRT connection string, including the destination IP, port, and passphrase. The \`mode=caller\` parameter is significant: it means this script will initiate the connection to a listening client (like \`ffplay\`).

3.  **GStreamer Pipeline**: The first part of the main command is a \`gst-launch-1.0\` pipeline.
    *   \`ximagesrc\`: This is the GStreamer element that captures the X11 display.
    *   \`video/x-raw,framerate=...\`: Specifies the capture format and framerate.
    *   \`videoconvert\`: Ensures the pixel format is compatible with the encoder.
    *   \`vp8enc\`: Encodes the raw video into the efficient VP8 format. The parameters (\`deadline=1\`, \`cpu-used=8\`) are tuned for low-latency streaming.
    *   \`rtpvp8pay\`: Prepares the VP8 video for streaming.
    *   \`fdsink\`: This is the key element that sends the output of the GStreamer pipeline to its standard output (stdout).

4.  **Piping to FFmpeg**: The pipe character (\`|\`) sends the GStreamer video stream directly into the standard input (stdin) of FFmpeg.
    *   \`ffmpeg -re -i pipe:0 ...\`: This tells FFmpeg to read from its stdin (\`pipe:0\`) at the native framerate (\`-re\`).
    *   \`-vcodec copy\`: This is a crucial optimization. It tells FFmpeg *not* to re-encode the video. The encoding has already been done by GStreamer. FFmpeg's only job is to wrap the video stream into the MPEG-TS format required for SRT.
    *   \`-f mpegts ... "\${SRT_URI}"\`: This command packages the stream and sends it to the destination SRT URI.

**Interaction with Other Files:**
*   **Launched by**: \`start_instance.sh\`.
*   **Reads**: Environment variables originally sourced from the instance's \`.env\` file.

**Overall Role:**
This is a specialized, performance-oriented script. It implements the \`ffmpeg_srt\` mode by creating a sophisticated media pipeline. By combining the strengths of GStreamer (efficient screen capture) and FFmpeg (robust streaming protocols), it provides a high-quality, low-latency video mirror.`
    },
    {
      type: 'file',
      name: 'start_xpra_mode.sh',
      language: 'bash',
      // FIX: Escaped backticks in template literal
      content: `#!/bin/bash
# start_xpra_mode.sh
# Starts an Xpra session for either a full desktop or a single application.
# This script is executed by start_instance.sh and inherits its environment variables.

echo "Starting Xpra mode..."

: "\${XPRA_PORT:=14500}"

# Base command for Xpra. --no-daemon is critical for watchdog supervision.
XPRA_CMD="xpra start --start-child-after-client=no --exit-with-children --bind-tcp=0.0.0.0:\${XPRA_PORT} --no-daemon"

if [ "$MODE" == "xpra_desktop" ]; then
    echo "Mode: xpra_desktop on port \${XPRA_PORT}"
    # Start a nested X session with a simple window manager (openbox).
    # This creates a persistent, clean desktop environment.
    exec \${XPRA_CMD} --start="dbus-launch openbox-session"
elif [ "$MODE" == "xpra_app" ]; then
    : "\${APP_NAME:=gedit}"
    echo "Mode: xpra_app ('\${APP_NAME}') on port \${XPRA_PORT}"
    # Start the specified application directly
    exec \${XPRA_CMD} --start="\${APP_NAME}"
else
    echo "ERROR: start_xpra_mode.sh called with invalid mode: $MODE" >&2
    exit 1
fi

echo "Xpra process exited with status $?."`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: start_xpra_mode.sh

**Primary Purpose:**
This script is responsible for launching the interactive remote desktop server, Xpra. It handles both the full desktop mode (\`xpra_desktop\`) and the single application forwarding mode (\`xpra_app\`).

**Key Logic & Workflow:**

1.  **Configuration & Defaults**: It first sets a default value for \`XPRA_PORT\` in case it's not defined in the \`.env\` file.

2.  **Base Command Construction**: It builds a base \`xpra start\` command with several important options:
    *   \`--start-child-after-client=no\`: Ensures the session and its application start immediately, without waiting for the first client to connect.
    *   \`--exit-with-children\`: Tells Xpra to terminate automatically if the application it's hosting closes.
    *   \`--bind-tcp=0.0.0.0:...\`: Makes the Xpra server listen for connections on the specified TCP port from any network interface.
    *   \`--no-daemon\`: This is critical for supervision. It forces Xpra to run in the foreground, so the \`watchdog.py\` script can monitor and control it directly. If it were to daemonize, the watchdog would immediately lose track of the process.

3.  **Mode-Specific Logic**: The script checks the \`$MODE\` variable to determine what kind of session to start.
    *   **If \`MODE\` is \`xpra_desktop\`**: It appends \`--start="dbus-launch openbox-session"\` to the command. This tells Xpra to launch a full, lightweight desktop environment (Openbox) inside a virtual display.
    *   **If \`MODE\` is \`xpra_app\`**: It gets the application name from the \`$APP_NAME\` variable (defaulting to \`gedit\`) and appends \`--start="\${APP_NAME}"\`. This tells Xpra to launch just that single application.

4.  **Execution with \`exec\`**: Finally, it uses \`exec\` to run the fully constructed Xpra command, replacing the shell script's process with the Xpra server process.

**Interaction with Other Files:**
*   **Launched by**: \`start_instance.sh\`.
*   **Reads**: Environment variables (\`MODE\`, \`XPRA_PORT\`, \`APP_NAME\`) originally sourced from the instance's \`.env\` file.

**Overall Role:**
This script is the bridge between the toolkit's generic service management and the specific functionality of Xpra. It translates the high-level mode settings from the \`.env\` file into the concrete command-line arguments that Xpra needs to start the correct type of interactive session.`
    },
    {
      type: 'file',
      name: 'watchdog.py',
      language: 'python',
      content: `#!/usr/bin/env python3
"""
watchdog.py
User-level process supervisor for mirror instances.
"""
import argparse
import os
import shlex
import signal
import subprocess
import sys
import time
import logging
from datetime import datetime

try:
    from systemd import journal
    JOURNAL_AVAILABLE = True
except ImportError:
    JOURNAL_AVAILABLE = False

parser = argparse.ArgumentParser(description="Process supervisor for mirror instances.")
parser.add_argument("--cmd", required=True, help="Instance name (e.g., demo)")
parser.add_argument("--name", required=True, help="Log identifier (e.g., mirror_demo)")
args = parser.parse_args()

INSTANCE = args.cmd
LOGNAME = args.name

envfile = os.path.expanduser(f"~/.config/mirror/{INSTANCE}.env")
if not os.path.isfile(envfile):
    print(f"Env file not found: {envfile}", file=sys.stderr)
    sys.exit(2)

# Load env into os.environ for children
with open(envfile, "r") as fh:
    for line in fh:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if "=" in line:
            k, v = line.split("=", 1)
            os.environ[k.strip()] = v.strip('"').strip("'")

LOG_DIR = os.environ.get("LOG_DIR", os.path.expanduser("~/.local/share/mirror_logs"))
os.makedirs(LOG_DIR, exist_ok=True)
logpath = os.path.join(LOG_DIR, f"{LOGNAME}.log")

# Setup logging
logger = logging.getLogger(LOGNAME)
logger.setLevel(logging.INFO)
formatter = logging.Formatter("%(asctime)s [%(levelname)s] %(message)s")

# File handler
fh = logging.FileHandler(logpath)
fh.setFormatter(formatter)
logger.addHandler(fh)

# Journal handler (optional) or stdout fallback
if JOURNAL_AVAILABLE:
    jh = journal.JournalHandler()
    jh.setFormatter(logging.Formatter("[%(levelname)s] %(message)s"))
    logger.addHandler(jh)
else:
    sh = logging.StreamHandler(sys.stdout)
    sh.setFormatter(formatter)
    logger.addHandler(sh)

def log_event(level, msg, **kwargs):
    message = f"{msg} | {kwargs}"
    if level == "info":
        logger.info(message)
    elif level == "warning":
        logger.warning(message)
    elif level == "error":
        logger.error(message)
    else:
        logger.debug(message)

# Assuming watchdog.py is in the same directory as the start scripts
REPO_DIR = os.path.abspath(os.path.dirname(__file__))
START_INSTANCE_SCRIPT = os.path.join(REPO_DIR, "start_instance.sh")
if not os.path.isfile(START_INSTANCE_SCRIPT) or not os.access(START_INSTANCE_SCRIPT, os.X_OK):
    log_event("error", "start_instance.sh missing or not executable", path=START_INSTANCE_SCRIPT)
    sys.exit(3)

cmd = [START_INSTANCE_SCRIPT, envfile]

shutdown = False
child = None

def handle_signal(sig, frame):
    global shutdown
    log_event("info", "signal_received", signal=sig)
    shutdown = True

signal.signal(signal.SIGTERM, handle_signal)
signal.signal(signal.SIGINT, handle_signal)

backoff = 1
MAX_BACKOFF = 60

log_event("info", "watchdog_start", instance=INSTANCE, env=envfile, log=logpath)

while not shutdown:
    log_event("info", "starting_child", cmd=" ".join(shlex.quote(x) for x in cmd))
    try:
        child = subprocess.Popen(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            preexec_fn=os.setsid, # Create a new process group
            env=os.environ.copy(),
            universal_newlines=True,
            encoding='utf-8',
            errors='replace'
        )
    except Exception as e:
        log_event("error", "spawn_failed", error=str(e))
        time.sleep(min(MAX_BACKOFF, backoff))
        backoff = min(MAX_BACKOFF, backoff * 2)
        continue

    backoff = 1 # Reset backoff on successful start

    try:
        for line in child.stdout:
            if shutdown:
                break
            line = line.rstrip()
            if line:
                log_event("info", "child_stdout", line=line)
    except Exception as e:
        log_event("error", "read_stdout_failed", error=str(e))

    if shutdown:
        try:
            pgid = os.getpgid(child.pid)
            log_event("info", "terminating_child_process_group", pid=child.pid, pgid=pgid)
            os.killpg(pgid, signal.SIGTERM)
            try:
                child.wait(timeout=10)
            except subprocess.TimeoutExpired:
                log_event("warning", "child_did_not_terminate_gracefully_killing", pid=child.pid)
                os.killpg(pgid, signal.SIGKILL)
        except ProcessLookupError:
            log_event("warning", "child_process_already_gone", pid=child.pid)
        except Exception as e:
            log_event("error", "terminate_failed", error=str(e))
        break

    rc = child.poll()
    if rc is None:
        rc = child.wait()
        
    log_event("warning", "child_exited", returncode=rc)
    time.sleep(min(MAX_BACKOFF, backoff))
    backoff = min(MAX_BACKOFF, backoff * 2)

log_event("info", "watchdog_exiting", instance=INSTANCE)
sys.exit(0)`,
      // FIX: Escaped backticks in template literal
      explanation: `### AI-Powered Explanation: watchdog.py

**Primary Purpose:**
This script is a robust process supervisor. Its sole job is to launch, monitor, and manage the lifecycle of a single mirror instance. It's the core component that provides reliability, ensuring that if a mirror process crashes, it is automatically logged and restarted. Systemd starts this watchdog, and the watchdog in turn starts the actual mirror process.

**Key Features & Logic:**

1.  **Instance-Specific Execution**: It's designed to be run for one specific instance, identified by the \`--cmd\` argument (e.g., \`my-stream\`). It loads the corresponding configuration from \`~/.config/mirror/my-stream.env\`.

2.  **Process Supervision Loop**: The main logic is a \`while not shutdown:\` loop. This loop represents the core supervision cycle:
    *   **Launch**: It starts the \`start_instance.sh\` script as a child process.
    *   **Monitor**: It continuously reads the child's standard output and streams it to both a log file and the systemd journal.
    *   **Restart**: If the child process exits unexpectedly, the loop continues. It waits for a period of time and then attempts to restart the process.

3.  **Process Group Management (\`preexec_fn=os.setsid\`)**: This is a critical feature for robust cleanup. When the watchdog starts the child process, it places it in a new process group. When the watchdog needs to shut down the instance, it sends a \`SIGTERM\` signal to the *entire process group* (\`os.killpg\`). This ensures that not only the main script but also any of its descendant processes (e.g., ffmpeg, xpra) are terminated properly, preventing orphaned processes.

4.  **Exponential Backoff**: If an instance fails repeatedly, the watchdog doesn't try to restart it immediately every time. It implements an "exponential backoff" strategy: the delay between restart attempts doubles after each failure (up to a maximum of 60 seconds). This prevents a rapidly crashing process from consuming excessive system resources.

5.  **Graceful Shutdown**: It listens for \`SIGTERM\` and \`SIGINT\` signals (typically sent by \`systemctl --user stop ...\`). Upon receiving a signal, it sets a \`shutdown\` flag, breaks the main loop, and cleanly terminates its child process group before exiting.

**Interaction with Other Files:**
*   **Launched by**: \`systemd/mirror@.service\`. Systemd is responsible for starting and stopping this watchdog.
*   **Reads**: The specific instance's \`.env\` file (e.g., \`~/.config/mirror/my-stream.env\`).
*   **Executes**: \`start_instance.sh\`, passing the path to the \`.env\` file. This delegates the logic of choosing which mode to run (ffmpeg vs. xpra) to the shell script.

**Overall Role:**
The watchdog is the heart of the toolkit's reliability. It acts as an intermediary between the high-level systemd service manager and the low-level mirror processes. It provides essential features like logging, automatic restarts, and clean shutdowns that systemd alone doesn't handle for complex, multi-process shell scripts.`
    },
    {
      type: 'file',
      name: 'test_connectivity.sh',
      language: 'bash',
      content: `#!/bin/bash
# test_connectivity.sh
# Performs a basic connectivity test for a given mirror instance.

INSTANCE_NAME="$1"
if [ -z "$INSTANCE_NAME" ]; then
    echo "Usage: $0 <instance_name>"
    exit 1
fi

ENV_FILE="$HOME/.config/mirror/\${INSTANCE_NAME}.env"
if [ ! -f "$ENV_FILE" ]; then
    echo "ERROR: Configuration file not found at $ENV_FILE"
    exit 1
fi

# Source the env file
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

echo "--- Testing Connectivity for Instance: $INSTANCE_NAME ---"
echo "Mode: $MODE"
echo ""

# Check if the systemd service is active
echo "1. Checking systemd service status..."
if systemctl --user is-active --quiet "mirror@\${INSTANCE_NAME}.service"; then
    echo "✅ Service is ACTIVE."
else
    echo "❌ Service is INACTIVE."
    echo "   Run 'systemctl --user start mirror@\${INSTANCE_NAME}.service' to start it."
    exit 1
fi
echo ""


# Check for listening ports based on mode
echo "2. Checking for listening ports..."
if [ "$MODE" == "ffmpeg_srt" ]; then
    PORT_TO_CHECK=\${SRT_DEST_PORT:-9999}
    IP_TO_CHECK=\${SRT_DEST_IP:-127.0.0.1}
    echo "   Checking for SRT listener on port \${PORT_TO_CHECK}..."
    # Note: SRT is UDP-based. ss is a better tool than netstat.
    if ss -uln | grep -q ":\${PORT_TO_CHECK}\\b"; then
        echo "✅ Port \${PORT_TO_CHECK} (UDP) appears to be open and listening on the client side."
    else
        echo "⚠️ Port \${PORT_TO_CHECK} (UDP) is NOT listening. The client (e.g., ffplay) must be running to open the port."
        echo "   This is expected for SRT's 'caller' mode where the server connects to a listening client."
        echo "   The test is successful as long as the service is active."
    fi
elif [[ "$MODE" == "xpra_desktop" || "$MODE" == "xpra_app" ]]; then
    PORT_TO_CHECK=\${XPRA_PORT:-14500}
    echo "   Checking for Xpra listener on port \${PORT_TO_CHECK}..."
    if ss -tln | grep -q ":\${PORT_TO_CHECK}\\b"; then
        echo "✅ Port \${PORT_TO_CHECK} (TCP) is open and listening."
    else
        echo "❌ Port \${PORT_TO_CHECK} (TCP) is NOT listening. The service might be starting or have an error."
        echo "   Check logs with 'journalctl --user -u mirror@\${INSTANCE_NAME}.service'"
        exit 1
    fi
fi
`,
        // FIX: Escaped backticks in template literal
        explanation: `### AI-Powered Explanation: test_connectivity.sh

**Primary Purpose:**
This script is a diagnostic tool designed to help users troubleshoot a mirror instance. It performs a series of checks to verify that the service is running and that the network ports are configured as expected.

**Key Logic & Workflow:**

1.  **Input and Config Loading**: It requires an instance name as an argument. Like other scripts, it then sources the corresponding \`.env\` file to load the instance's configuration.

2.  **Systemd Service Check**: The first and most important check is to see if the underlying systemd service is active. It uses \`systemctl --user is-active\`. If the service isn't running, the script exits immediately with an error, as further checks are pointless.

3.  **Mode-Dependent Port Check**: The script's logic then diverges based on the instance \`MODE\`.
    *   **For \`ffmpeg_srt\`**: It checks for a listening UDP port using \`ss -uln\`. Importantly, it provides a helpful warning (\`⚠️\`) to the user, explaining that for SRT in "caller" mode, the port will only be opened by the *client* (\`ffplay\`), not the server. This context is crucial for preventing user confusion.
    *   **For Xpra modes**: It checks for a listening TCP port using \`ss -tln\`. For Xpra, the server *should* be listening, so if the port isn't found, it's considered an error, and the user is advised to check the logs.

**Interaction with Other Files:**
*   **Launched by**: The user directly, or via the \`gui.py\` or \`src/cli.py test\` command.
*   **Reads**: The instance-specific \`.env\` file.
*   **Interacts with**: The system's \`systemctl\` and \`ss\` (socket statistics) commands to probe the state of the system.

**Overall Role:**
This script serves as a guided "first-step" for debugging. Instead of having users manually run multiple commands to check services and ports, it consolidates the process into a single, easy-to-run script that provides clear, actionable feedback with checkmarks and crosses. It improves the user experience by making troubleshooting more straightforward.`
    },
    {
      type: 'file',
      name: 'gui.py',
      language: 'python',
      // FIX: Escaped backticks in template literal
      content: `#!/usr/bin/env python3
"""
Tkinter GUI for Fedora Mirror Toolkit

⚠️ IMPORTANT: This GUI is provided for historical compatibility.
For robust instance creation, management, and better error handling,
please use the command-line interface: \`python3 src/cli.py\`
"""
import os
import subprocess
import tkinter as tk
from tkinter import messagebox, scrolledtext
import threading
import shlex
import signal
import time
import sys

CONFIG_DIR = os.path.expanduser("~/.config/mirror")
SYSTEMCTL = ["systemctl", "--user"]

# Track running clients (instance_name -> process_object)
CLIENT_PROCS = {}

def list_instances():
    if not os.path.isdir(CONFIG_DIR):
        return []
    return sorted([f[:-4] for f in os.listdir(CONFIG_DIR) if f.endswith(".env")])

def run_cmd(cmd):
    try:
        return subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True, encoding='utf-8')
    except subprocess.CalledProcessError as e:
        return e.output
    except FileNotFoundError:
        return f"Error: Command not found: {cmd[0]}"

def load_env(name):
    env_file = os.path.join(CONFIG_DIR, f"{name}.env")
    env = {}
    if os.path.exists(env_file):
        with open(env_file, 'r', encoding='utf-8') as f:
            for line in f:
                if "=" in line and not line.strip().startswith("#"):
                    k, v = line.strip().split("=", 1)
                    env[k] = v.strip('"').strip("'")
    return env

def start_instance(name):
    if not name: return
    output = run_cmd(SYSTEMCTL + ["start", f"mirror@{name}"])
    messagebox.showinfo("Start", f"Attempted to start {name}\\n\\n{output}")
    env = load_env(name)
    if env.get("CONNECT_ON_START", "false").lower() == "true":
        time.sleep(2) # Give service a moment to start
        connect_instance(name)

def stop_instance(name):
    if not name: return
    output = run_cmd(SYSTEMCTL + ["stop", f"mirror@{name}"])
    messagebox.showinfo("Stop", f"Attempted to stop {name}\\n\\n{output}")
    if name in CLIENT_PROCS:
        detach_instance(name)

def test_instance(name):
    if not name: return
    script = os.path.abspath(os.path.join(os.path.dirname(__file__), "test_connectivity.sh"))
    if not os.path.exists(script) or not os.access(script, os.X_OK):
        messagebox.showerror("Error", f"test_connectivity.sh not found or not executable at {script}")
        return
    output = run_cmd([script, name])
    LogWindowStatic(f"Connectivity Test: {name}", output)

def show_logs(name):
    if not name: return
    JournalTailWindow(f"Logs for {name}", f"mirror@{name}.service")

def connect_instance(name):
    if not name: return
    env = load_env(name)
    mode = env.get("MODE", "ffmpeg_srt")
    cmd_str = None

    if mode == "ffmpeg_srt":
        ip = env.get("SRT_DEST_IP", "127.0.0.1")
        port = env.get("SRT_DEST_PORT", "9999")
        passphrase = env.get("SRT_PASSPHRASE", "secret")
        cmd_str = f"ffplay -fs -i srt://{ip}:{port}?passphrase={passphrase}&mode=listener"
    elif mode.startswith("xpra"):
        port = env.get("XPRA_PORT", "14500")
        cmd_str = f"xpra attach --fullscreen tcp://127.0.0.1:{port}"
    else:
        messagebox.showerror("Error", f"Unknown or unsupported mode: {mode}")
        return

    proc = CLIENT_PROCS.get(name)
    if proc and proc.poll() is None:
        messagebox.showwarning("Connect", f"Client for {name} is already running (PID: {proc.pid}).")
        return

    try:
        cmd_list = shlex.split(cmd_str)
        proc = subprocess.Popen(cmd_list, preexec_fn=os.setsid)
        CLIENT_PROCS[name] = proc
        messagebox.showinfo("Connect", f"Started client for {name}:\\nPID: {proc.pid}\\nCommand: {cmd_str}")
    except FileNotFoundError:
        client_name = 'ffplay' if mode == 'ffmpeg_srt' else 'xpra'
        messagebox.showerror("Error", f"Client executable not found. Is {client_name} installed?")
    except Exception as e:
        messagebox.showerror("Error", f"Failed to start client:\\n{e}")

def detach_instance(name):
    if not name: return
    proc = CLIENT_PROCS.pop(name, None)
    if proc and proc.poll() is None:
        try:
            pgid = os.getpgid(proc.pid)
            os.killpg(pgid, signal.SIGTERM)
            proc.wait(timeout=3)
            messagebox.showinfo("Detach", f"Client for {name} (PID: {proc.pid}) stopped.")
        except ProcessLookupError:
            messagebox.showwarning("Detach", f"Client process for {name} was already gone.")
        except subprocess.TimeoutExpired:
            os.killpg(pgid, signal.SIGKILL)
            messagebox.showwarning("Detach", f"Client for {name} did not exit gracefully and was killed.")
        except Exception as e:
            messagebox.showerror("Error", f"Failed to stop client:\\n{e}")
    else:
        messagebox.showwarning("Detach", f"No active client found for {name}.")

class LogWindowStatic:
    def __init__(self, title, text):
        win = tk.Toplevel()
        win.title(title)
        txt = scrolledtext.ScrolledText(win, wrap=tk.WORD, width=100, height=30)
        txt.insert(tk.END, text)
        txt.configure(state="disabled")
        txt.pack(expand=True, fill="both", padx=10, pady=10)
        win.transient(tk.Toplevel())

class JournalTailWindow:
    def __init__(self, title, unit):
        self.unit = unit
        self.proc = None
        self.stop_event = threading.Event()
        self.win = tk.Toplevel()
        self.win.title(title)
        self.txt = scrolledtext.ScrolledText(self.win, wrap=tk.WORD, width=100, height=30, bg="black", fg="white")
        self.txt.pack(expand=True, fill="both")
        self.win.protocol("WM_DELETE_WINDOW", self.close)
        threading.Thread(target=self.stream_logs, daemon=True).start()

    def stream_logs(self):
        cmd = ["journalctl", "-fu", self.unit, "--user", "-o", "cat"]
        try:
            self.proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, text=True, bufsize=1, encoding='utf-8', errors='replace')
            for line in iter(self.proc.stdout.readline, ''):
                if self.stop_event.is_set(): break
                self.txt.insert(tk.END, line)
                self.txt.see(tk.END)
        except FileNotFoundError:
            self.txt.insert(tk.END, "ERROR: journalctl command not found.\\n")
        except Exception as e:
            self.txt.insert(tk.END, f"ERROR: An unexpected error occurred: {e}\\n")
        finally:
            if self.proc and self.proc.poll() is None: self.proc.terminate()

    def close(self):
        self.stop_event.set()
        if self.proc: self.proc.terminate()
        self.win.destroy()

def main():
    root = tk.Tk()
    root.title("Fedora Mirror Toolkit GUI")
    root.geometry("600x400")

    warning_label = tk.Label(root, text="⚠️ For robust instance management, please use the \`src/cli.py\` command-line tool.", fg="orange")
    warning_label.pack(pady=5)

    tk.Label(root, text="Available Instances").pack()

    listbox = tk.Listbox(root, selectmode=tk.SINGLE)
    listbox.pack(fill="both", expand=True, padx=10, pady=5)

    def refresh_instances():
        listbox.delete(0, tk.END)
        instances = list_instances()
        for inst in instances:
            listbox.insert(tk.END, inst)
        if instances:
            listbox.selection_set(0)

    refresh_instances()

    btn_frame = tk.Frame(root)
    btn_frame.pack(fill="x", pady=5, padx=10)

    def get_selected():
        try:
            return listbox.get(listbox.curselection())
        except tk.TclError:
            return None

    tk.Button(btn_frame, text="Refresh", command=refresh_instances).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Start", command=lambda: start_instance(get_selected())).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Stop", command=lambda: stop_instance(get_selected())).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Test", command=lambda: test_instance(get_selected())).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Logs", command=lambda: show_logs(get_selected())).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Connect", command=lambda: connect_instance(get_selected())).pack(side="left", padx=2)
    tk.Button(btn_frame, text="Detach", command=lambda: detach_instance(get_selected())).pack(side="left", padx=2)

    root.mainloop()

if __name__ == "__main__":
    main()`,
      // FIX: Escaped backticks in template literal
      explanation: `### AI-Powered Explanation: gui.py

**Primary Purpose:**
This script provides a simple, graphical user interface (GUI) for managing existing mirror instances. It is built using Python's built-in Tkinter library. It serves as a more visual, point-and-click alternative to the command-line tools for basic operations.

**Key Features & Logic:**

1.  **Instance Discovery**: On startup, the GUI scans the \`~/.config/mirror\` directory to find all \`.env\` files. Each file represents an instance, which is then displayed in a listbox for the user to select.

2.  **Systemd Interaction**: The core of its management functionality relies on executing \`systemctl --user\` commands as subprocesses.
    *   **Start/Stop**: The "Start" and "Stop" buttons construct and run commands like \`systemctl --user start mirror@instance_name\`. This is how it communicates with the underlying service management system.

3.  **Client Connection (\`connect_instance\`)**:
    *   This function reads the selected instance's \`.env\` file to determine its mode (\`ffmpeg_srt\` or \`xpra\`) and connection parameters (IP, port, etc.).
    *   It then constructs the appropriate client command (\`ffplay ...\` or \`xpra attach ...\`).
    *   Finally, it launches this client command as a new local process using \`subprocess.Popen\`, allowing the user to view the mirror.

4.  **Live Log Viewing (\`JournalTailWindow\`)**:
    *   This feature provides a real-time view of an instance's logs.
    *   It creates a new window and launches a \`journalctl -fu mirror@instance_name\` command in a background thread.
    *   As the \`journalctl\` command outputs new log lines, the thread reads them and inserts them into the Tkinter text widget, creating a live "tail" effect.

5.  **Explicit Warning**: The code includes a prominent warning, both in the docstring and directly in the GUI window. This is a crucial piece of UX, guiding users toward the more powerful and modern \`src/cli.py\` for complex tasks like instance creation, and setting the expectation that the GUI is for basic, legacy use.

**Interaction with Other Files:**
*   **Reads**: \`.env\` files from \`~/.config/mirror\`.
*   **Executes**:
    *   \`systemctl --user\` commands to control the \`mirror@.service\` units.
    *   \`journalctl --user\` to stream logs.
    *   Client applications like \`ffplay\` and \`xpra\`.
*   **Does NOT interact with**: The Python source code in the \`src/\` directory. It is a completely separate application that works by reading the same config files and calling the same system commands.

**Overall Role:**
The GUI serves as a legacy front-end for the toolkit. It provides a user-friendly way to perform the most common day-to-day tasks: starting, stopping, and connecting to instances. Its design is intentionally simple, acting as a wrapper around shell commands rather than containing complex logic itself.`
    },
    {
      type: 'directory',
      name: 'systemd',
      children: [
        {
          type: 'file',
          name: 'mirror@.service',
          language: 'ini',
          content: `[Unit]
Description=Mirror instance %i
After=default.target

[Service]
ExecStart=%h/fedora_mirror_toolkit/watchdog.py --cmd %i --name mirror_%i
Restart=always
Environment=HOME=%h

[Install]
WantedBy=default.target`,
          // FIX: Escaped backticks in template literal
          explanation: `### AI-Powered Explanation: systemd/mirror@.service

**Primary Purpose:**
This file is a systemd "template unit file". It defines how systemd, the system and service manager for Linux, should run and manage any mirror instance as a persistent, user-level service. The "@" symbol in the filename signifies that it's a template.

**Key Sections & Directives:**

1.  **\`[Unit]\` Section**:
    *   **\`Description=Mirror instance %i\`**: Provides a human-readable description for the service. The \`%i\` is a special "instance specifier". When you run a command like \`systemctl --user start mirror@my-stream\`, systemd replaces \`%i\` with the instance name ("my-stream").
    *   **\`After=default.target\`**: A dependency directive, telling systemd to only start this service after the main user session targets are up and running.

2.  **\`[Service]\` Section**: This is the core of the unit file, defining how the service is executed.
    *   **\`ExecStart=%h/fedora_mirror_toolkit/watchdog.py --cmd %i --name mirror_%i\`**: This is the most critical line.
        *   It specifies the exact command to run when the service is started.
        *   **\`%h\`** is another specifier that systemd replaces with the user's home directory path (e.g., \`/home/user\`). This makes the path portable across different users.
        *   It executes the **\`watchdog.py\`** script, not the actual mirror process. This is a deliberate design choice to delegate process supervision to the watchdog.
        *   It passes the instance name (\`%i\`) to the watchdog via the \`--cmd\` and \`--name\` arguments, so the watchdog knows which instance to manage and how to name its logs.
    *   **\`Restart=always\`**: This tells systemd that if the \`watchdog.py\` process ever exits (for any reason other than a clean stop command), systemd should automatically try to restart it. This provides a second layer of reliability on top of the watchdog's own restart logic.

3.  **\`[Install]\` Section**:
    *   **\`WantedBy=default.target\`**: This defines how the service is enabled. When a user runs \`systemctl --user enable mirror@my-stream\`, systemd creates a symbolic link that makes this service part of the default user session startup, causing it to launch automatically on login.

**Interaction with Other Files:**
*   **Executed by**: The systemd daemon itself.
*   **Executes**: The \`watchdog.py\` script. This is its only direct interaction. The service file has no knowledge of the specific mirror modes (ffmpeg/xpra); it only knows how to start the watchdog, which handles the rest.
*   **Installed by**: The \`interactive_setup_mirror.sh\` script copies this file into the user's systemd directory (\`~/.config/systemd/user/\`).

**Overall Role:**
This file provides the crucial integration between the toolkit and the operating system's service management framework. It turns a collection of scripts into a robust, manageable, and auto-starting background service, which is essential for a "server-like" application such as a screen mirror.`
        },
      ]
    },
    {
      type: 'directory',
      name: 'src',
      children: [
        {
            type: 'file',
            name: '__init__.py',
            language: 'python',
            content: `# This file can be empty. It marks the 'src' directory as a Python package.`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/__init__.py

**Primary Purpose:**
This file, while empty, serves a critical function in the Python ecosystem. Its presence in the \`src/\` directory tells the Python interpreter to treat the \`src\` directory as a "package".

**Key Logic & Workflow:**

*   When a Python script (like the top-level \`gui.py\` or an external test runner) tries to import code from the \`src\` directory using a statement like \`from src import cli\`, Python looks for an \`__init__.py\` file.
*   If the file exists, Python recognizes \`src\` as a package, allowing modules within it (\`cli.py\`, \`config_manager.py\`, etc.) to be imported and to import from each other using relative imports (e.g., \`from .exceptions import MirrorError\` inside \`config_manager.py\`).
*   If this file were missing, trying to import from \`src\` would likely result in an \`ImportError\`.

**Interaction with Other Files:**
*   It doesn't execute any code or interact with other files directly.
*   It is implicitly used by the Python interpreter whenever any other file attempts to import from the \`src\` directory or when modules inside \`src\` import from their siblings.

**Overall Role:**
The \`__init__.py\` file is the "glue" that turns a simple directory of Python scripts into a cohesive, importable Python package. It is essential for creating a well-structured, modular, and maintainable Python application.`
        },
        {
          type: 'file',
          name: 'cli.py',
          language: 'python',
          content: `#!/usr/bin/env python3
"""
Main CLI for the Fedora Mirror Toolkit.
"""
import click
import sys
import time
from . import config_manager, systemd_manager, log_viewer, client_manager
from .exceptions import MirrorError

@click.group(context_settings=dict(help_option_names=['-h', '--help']))
def cli():
    """Fedora Mirror Toolkit CLI for managing screen/app mirrors."""
    pass

@cli.command()
@click.argument('name')
@click.option('--mode', required=True, type=click.Choice(['ffmpeg_srt', 'xpra_desktop', 'xpra_app']), help='The streaming mode.')
@click.option('--connect-on-start', is_flag=True, default=False, help='Auto-connect client when service starts.')
@click.option('--ip', 'srt_dest_ip', default='127.0.0.1', help='(ffmpeg_srt) Destination IP.')
@click.option('--srt-port', 'srt_dest_port', default=9999, type=int, help='(ffmpeg_srt) Destination port.')
@click.option('--srt-passphrase', help='(ffmpeg_srt) Passphrase for SRT stream.')
@click.option('--xpra-port', default=14500, type=int, help='(xpra) TCP port for Xpra modes.')
@click.option('--app-name', default='firefox', help='(xpra_app) Application to launch.')
def create(name, **kwargs):
    """Create a new mirror instance."""
    try:
        # Filter out None values so they don't get written to the file
        config = {k: v for k, v in kwargs.items() if v is not None}
        config_manager.create_instance_env(name, config)
        click.secho(f"Successfully created instance '{name}'.", fg="green")
        click.echo(f"Config file created at: {config_manager.get_instance_path(name)}")
        click.echo("To start it, run:")
        click.echo(f"  python3 {sys.argv[0]} start {name}")
    except MirrorError as e:
        click.secho(f"Error: {e}", fg="red", err=True)
        sys.exit(1)

@cli.command(name="list")
def list_instances():
    """List all available instances and their status."""
    try:
        instances = config_manager.list_instances()
        if not instances:
            click.echo("No instances found. Create one with the 'create' command.")
            return
        
        click.echo("Available instances:")
        for name in instances:
            status = systemd_manager.get_unit_status(name)
            color = "green" if status == "active" else "red" if status in ["inactive", "failed"] else "yellow"
            enabled_str = "enabled" if systemd_manager.is_enabled(name) else "disabled"
            click.echo(f"- {name} (status: {click.style(status, fg=color)}, {enabled_str})")
    except MirrorError as e:
        click.secho(f"Error: {e}", fg="red", err=True)
        sys.exit(1)

def _instance_action(name: str, action_func, past_tense: str):
    try:
        action_func(name)
        click.secho(f"Instance '{name}' {past_tense} successfully.", fg="green")
    except MirrorError as e:
        click.secho(f"Error for '{name}': {e}", fg="red", err=True)
        sys.exit(1)

@cli.command()
@click.argument('name')
def start(name):
    """Start a mirror instance service."""
    _instance_action(name, systemd_manager.start_instance, "started")

@cli.command()
@click.argument('name')
def stop(name):
    """Stop a mirror instance service."""
    _instance_action(name, systemd_manager.stop_instance, "stopped")

@cli.command()
@click.argument('name')
def restart(name):
    """Restart a mirror instance service."""
    _instance_action(name, systemd_manager.restart_instance, "restarted")

@cli.command()
@click.argument('name')
def enable(name):
    """Enable a mirror instance to start on login."""
    _instance_action(name, systemd_manager.enable_instance, "enabled")

@cli.command()
@click.argument('name')
def disable(name):
    """Disable a mirror instance from starting on login."""
    _instance_action(name, systemd_manager.disable_instance, "disabled")

@cli.command()
@click.argument('name')
@click.option('-n', '--lines', default=20, help='Number of historical lines to show.')
@click.option('-f', '--follow', is_flag=True, help='Follow log output in real-time.')
def logs(name, lines, follow):
    """Show logs for an instance."""
    try:
        if follow:
            click.secho(f"--- Following logs for '{name}'. Press Ctrl+C to exit. ---", fg="cyan")
            log_viewer.stream_live_logs(name)
        else:
            click.secho(f"--- Showing last {lines} log lines for '{name}'. ---", fg="cyan")
            historical_logs = log_viewer.get_historical_logs(name, lines)
            click.echo(historical_logs)
    except MirrorError as e:
        click.secho(f"Error getting logs for '{name}': {e}", fg="red", err=True)
        sys.exit(1)
    except KeyboardInterrupt:
        click.echo() # Newline after Ctrl+C
        click.secho("--- Stopped following logs. ---", fg="cyan")

@cli.command()
@click.argument('name')
def connect(name):
    """Connect a local client (ffplay/xpra) to a running instance."""
    _instance_action(name, client_manager.connect_client, "client connection process started")

@cli.command()
@click.argument('name')
def detach(name):
    """Detach (stop) a local client for an instance."""
    _instance_action(name, client_manager.detach_client, "client detached")

@cli.command()
@click.argument('name')
def delete(name):
    """Stop, disable, and delete an instance's configuration."""
    try:
        click.confirm(f"Are you sure you want to permanently delete instance '{name}'?", abort=True)
        click.echo(f"Stopping service for '{name}'...")
        systemd_manager.stop_instance(name)
        time.sleep(1)
        click.echo(f"Disabling service for '{name}'...")
        systemd_manager.disable_instance(name)
        click.echo(f"Deleting config file for '{name}'...")
        config_manager.delete_instance_env(name)
        click.secho(f"Instance '{name}' deleted successfully.", fg="green")
    except MirrorError as e:
        click.secho(f"Error deleting '{name}': {e}", fg="red", err=True)
        if config_manager.instance_exists(name):
             click.echo("Attempting to delete config file anyway...")
             config_manager.delete_instance_env(name)
        sys.exit(1)

if __name__ == '__main__':
    cli()`,
          // FIX: Escaped backticks in template literal
          explanation: `### AI-Powered Explanation: src/cli.py

**Primary Purpose:**
This script is the main entry point for the powerful, modern command-line interface (CLI) of the toolkit. It uses the \`Click\` library to create a structured, user-friendly, and self-documenting set of commands for managing every aspect of the mirror instances. It acts as the primary controller for the backend Python modules.

**Key Features & Logic:**

1.  **Command Structure (\`@click.group\`, \`@cli.command\`)**: The script uses decorators from the \`Click\` library to define a clear command hierarchy.
    *   \`@click.group()\` establishes the main \`cli\` entry point.
    *   \`@cli.command()\` defines sub-commands like \`create\`, \`list\`, \`start\`, \`stop\`, etc. This makes the CLI intuitive to use (e.g., \`./cli.py create my-stream\`).

2.  **Argument & Option Parsing**: \`Click\` handles all the complexity of parsing command-line arguments (\`@click.argument\`) and options (\`@click.option\`). It automatically handles type checking, default values, and generating help messages (\`--help\`).

3.  **Delegation of Logic**: **This is the most important design principle of this file.** The \`cli.py\` script itself contains very little business logic. Its primary role is to:
    *   Parse user input from the command line.
    *   Call the appropriate function from one of the specialized manager modules (\`config_manager\`, \`systemd_manager\`, etc.).
    *   Catch any specific \`MirrorError\` exceptions raised by the managers.
    *   Format the output (success or error messages) and print it to the console with user-friendly colors (\`click.secho\`).

4.  **Centralized Error Handling**: By wrapping manager calls in \`try...except MirrorError\` blocks, the CLI provides a consistent error reporting experience to the user. No matter which manager fails, the error is caught here and presented in a uniform way.

**Interaction with Other Files:**

*   **This is the central orchestrator.** It imports and uses functions from all the other manager modules within the \`src/\` directory:
    *   \`config_manager.py\`: For creating, deleting, and reading \`.env\` configuration files.
    *   \`systemd_manager.py\`: For starting, stopping, and checking the status of the systemd services.
    *   \`log_viewer.py\`: For streaming live or historical logs from journalctl.
    *   \`client_manager.py\`: For connecting and detaching local \`ffplay\` or \`xpra\` clients.
    *   \`exceptions.py\`: To catch custom, predictable errors.

**Overall Role:**
The \`cli.py\` script serves as the "public API" for the toolkit's backend logic. It separates the user interface (the command-line definitions) from the implementation details (the manager modules). This separation of concerns makes the entire system cleaner, easier to test, and more maintainable.`
        },
        {
            type: 'file',
            name: 'config_manager.py',
            language: 'python',
            content: `# src/config_manager.py
import os
from pathlib import Path
from .exceptions import ConfigError

CONFIG_DIR = Path.home() / ".config" / "mirror"

def _ensure_config_dir_exists():
    """Creates the main config directory if it doesn't exist."""
    CONFIG_DIR.mkdir(parents=True, exist_ok=True)

def get_instance_path(name: str) -> Path:
    """Gets the full path to an instance's config file."""
    return CONFIG_DIR / f"{name}.env"

def instance_exists(name: str) -> bool:
    """Check if a configuration file for an instance exists."""
    return get_instance_path(name).is_file()

def create_instance_env(name: str, config: dict):
    """Creates a new .env file for an instance."""
    _ensure_config_dir_exists()
    if not name.isalnum():
        raise ConfigError("Instance name must be alphanumeric.")
    if instance_exists(name):
        raise ConfigError(f"Instance '{name}' already exists.")

    env_path = get_instance_path(name)
    
    with env_path.open("w") as f:
        f.write(f"# Configuration for instance: {name}\\n")
        f.write("# Auto-generated by Mirror Toolkit CLI\\n\\n")
        for key, value in config.items():
            if isinstance(value, bool):
                value = str(value).lower()
            if ' ' in str(value):
                value = f'"{value}"'
            f.write(f"{key.upper()}={value}\\n")

def delete_instance_env(name: str):
    """Deletes an instance's .env file."""
    if not instance_exists(name):
        raise ConfigError(f"Instance '{name}' does not exist.")
    try:
        get_instance_path(name).unlink()
    except OSError as e:
        raise ConfigError(f"Could not delete config file for '{name}': {e}")

def list_instances() -> list[str]:
    """Lists all available instance names."""
    if not CONFIG_DIR.is_dir():
        return []
    return sorted([p.stem for p in CONFIG_DIR.glob("*.env")])

def load_instance_config(name: str) -> dict:
    """Loads an instance's .env file into a dictionary."""
    if not instance_exists(name):
        raise ConfigError(f"Instance '{name}' does not exist.")
    
    config = {}
    with get_instance_path(name).open("r") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            config[key.strip()] = value.strip().strip('"').strip("'")
    return config`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/config_manager.py

**Primary Purpose:**
This Python module is solely responsible for all operations related to instance configuration files (\`.env\` files). It acts as a specialized, centralized API for creating, reading, validating, and deleting instance configurations, ensuring that this logic is not scattered across different parts of the application.

**Key Functions & Logic:**

*   **\`_ensure_config_dir_exists()\`**: A private helper function that makes sure the main configuration directory (\`~/.config/mirror\`) exists before any file operations are attempted. This prevents errors when the toolkit is run for the first time.

*   **\`instance_exists(name)\`**: A simple but important function that checks if a config file for a given instance name already exists. This is used to prevent accidentally overwriting an existing instance.

*   **\`create_instance_env(name, config)\`**: This is the core creation logic.
    *   It performs validation, ensuring the instance name is valid and doesn't already exist.
    *   It takes a dictionary of configuration options (parsed by \`cli.py\`) and writes them into a new \`.env\` file in the correct format (\`KEY=VALUE\`). This abstracts the file I/O operations away from the CLI.

*   **\`list_instances()\`**: Scans the configuration directory and returns a clean list of all existing instance names.

*   **\`load_instance_config(name)\`**: Reads a specific instance's \`.env\` file and parses it into a Python dictionary, making the configuration easy to work with in other parts of the Python code (like the \`client_manager\`).

**Interaction with Other Files:**
*   **Used by**: \`src/cli.py\` extensively. The CLI delegates all its configuration-related tasks (create, list, delete) to this manager.
*   **Used by**: \`src/client_manager.py\` and potentially other managers that need to read instance-specific settings to perform their tasks.
*   **Manages**: All \`.env\` files within the \`~/.config/mirror/\` directory.
*   **Uses**: \`src/exceptions.py\` to raise specific \`ConfigError\` exceptions when something goes wrong (e.g., instance already exists, name is invalid).

**Overall Role:**
The \`config_manager.py\` embodies the Single Responsibility Principle. By handling only configuration files, it provides a clean, testable, and maintainable interface for a critical part of the toolkit. It ensures that all configuration logic is consistent and located in one place.`
        },
        {
            type: 'file',
            name: 'systemd_manager.py',
            language: 'python',
            // FIX: Escaped backticks in template literal
            content: `# src/systemd_manager.py
import subprocess
from .exceptions import SystemdError
from .config_manager import instance_exists

def _run_systemctl_command(args: list[str], check: bool = True) -> str:
    """Helper to run a systemctl --user command and handle errors."""
    try:
        cmd = ["systemctl", "--user"] + args
        result = subprocess.run(
            cmd,
            check=check,
            capture_output=True,
            text=True,
            timeout=10
        )
        if result.returncode != 0 and check:
             raise SystemdError(result.stderr.strip() or f"Command failed with exit code {result.returncode}")
        return (result.stdout or result.stderr).strip()
    except FileNotFoundError:
        raise SystemdError("\`systemctl\` command not found. Is systemd running?")
    except subprocess.CalledProcessError as e:
        raise SystemdError(f"Systemd command failed: {e.stderr.strip()}")
    except subprocess.TimeoutExpired:
        raise SystemdError("Systemd command timed out.")

def _get_service_name(name: str) -> str:
    if not instance_exists(name):
        raise SystemdError(f"Instance '{name}' does not exist. Cannot perform systemd operations.")
    return f"mirror@{name}.service"

def start_instance(name: str):
    """Starts the systemd service for an instance."""
    _run_systemctl_command(["start", _get_service_name(name)])

def stop_instance(name: str):
    """Stops the systemd service for an instance."""
    _run_systemctl_command(["stop", _get_service_name(name)])

def restart_instance(name: str):
    """Restarts the systemd service for an instance."""
    _run_systemctl_command(["restart", _get_service_name(name)])

def enable_instance(name: str):
    """Enables the systemd service for an instance."""
    _run_systemctl_command(["enable", _get_service_name(name)])

def disable_instance(name: str):
    """Disables the systemd service for an instance."""
    _run_systemctl_command(["disable", _get_service_name(name)])

def get_unit_status(name: str) -> str:
    """Gets the status of the systemd service for an instance."""
    if not instance_exists(name):
        return "not-found"
    try:
        # 'is-active' has a non-zero exit code if inactive, so check=False
        return _run_systemctl_command(["is-active", _get_service_name(name)], check=False)
    except SystemdError:
        return "unknown"

def is_enabled(name: str) -> bool:
    """Checks if the systemd service for an instance is enabled."""
    if not instance_exists(name):
        return False
    try:
        status = _run_systemctl_command(["is-enabled", _get_service_name(name)], check=False)
        return status == "enabled"
    except SystemdError:
        return False`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/systemd_manager.py

**Primary Purpose:**
This module serves as a Python wrapper around the \`systemctl --user\` command. Its purpose is to abstract away the details of running shell commands for service management, providing clean Python functions to start, stop, and check the status of mirror instances.

**Key Functions & Logic:**

*   **\`_run_systemctl_command(args)\`**: This private helper function is the core of the module.
    *   It constructs the full \`systemctl --user\` command.
    *   It uses Python's \`subprocess.run\` to execute the command.
    *   Crucially, it includes robust error handling. It catches common issues like the \`systemctl\` command not being found, the command returning a non-zero exit code (\`CalledProcessError\`), or the command timing out.
    *   When an error occurs, it raises a custom \`SystemdError\`, providing clear feedback to the calling code (the CLI).

*   **\`start_instance(name)\`**, **\`stop_instance(name)\`**: These are simple, expressive public functions. They take an instance name, construct the appropriate service unit name (e.g., \`mirror@my-stream.service\`), and call the helper function to execute the \`start\` or \`stop\` action.

*   **\`get_unit_status(name)\`**: This function is slightly different because \`systemctl is-active\` returns a non-zero exit code for inactive services, which \`subprocess.run(check=True)\` would treat as an error. Therefore, it calls the command without \`check=True\` and returns the raw output ("active" or "inactive").

**Interaction with Other Files:**
*   **Used by**: \`src/cli.py\`. The \`start\`, \`stop\`, and \`list\` (for status) commands in the CLI delegate directly to the functions in this module.
*   **Interacts with**: The system's \`systemctl\` executable to manage the \`mirror@.service\` units.
*   **Uses**: \`src/exceptions.py\` to raise \`SystemdError\`.

**Overall Role:**
This module provides a safe and reliable bridge between the Python application and the system's service manager. By centralizing the subprocess calls and error handling, it makes the CLI code cleaner, more readable, and less prone to errors related to shell command execution. It effectively translates Python function calls into systemd operations.`
        },
        {
            type: 'file',
            name: 'log_viewer.py',
            language: 'python',
            // FIX: Escaped backticks in template literal
            content: `# src/log_viewer.py
import subprocess
import sys
from .exceptions import SystemdError
from .systemd_manager import _get_service_name

def stream_live_logs(name: str):
    """Streams live logs from journalctl for a given instance."""
    service_name = _get_service_name(name)
    cmd = ["journalctl", "--user", "-fu", service_name, "-o", "cat"]
    try:
        process = subprocess.Popen(cmd, stdout=sys.stdout, stderr=sys.stderr, text=True)
        process.wait()
    except FileNotFoundError:
        raise SystemdError("\`journalctl\` command not found.")
    except Exception as e:
        raise SystemdError(f"Failed to stream logs: {e}")

def get_historical_logs(name: str, lines: int) -> str:
    """Gets the last N lines of logs from journalctl."""
    service_name = _get_service_name(name)
    cmd = ["journalctl", "--user", "-u", service_name, "-n", str(lines), "--no-pager", "-o", "cat"]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=False)
        output = result.stdout or result.stderr
        if result.returncode != 0 and "No entries" not in output:
             raise SystemdError(f"journalctl failed: {output.strip()}")
        return output
    except FileNotFoundError:
        raise SystemdError("\`journalctl\` command not found.")
    except Exception as e:
        raise SystemdError(f"Failed to get logs: {e}")`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/log_viewer.py

**Primary Purpose:**
This module is a dedicated wrapper for the \`journalctl\` command, providing a clean Python interface for accessing the logs of mirror instances managed by systemd.

**Key Functions & Logic:**

*   **\`stream_live_logs(name)\`**: This function implements the "follow" or "tail" functionality for logs.
    *   It constructs a \`journalctl --user -fu ...\` command. The \`-f\` flag is crucial for following the logs in real-time.
    *   It uses \`subprocess.Popen\` to execute the command and immediately pipes the process's standard output directly to the script's own standard output (\`sys.stdout\`). This creates a seamless streaming effect in the user's terminal.
    *   It waits for the process to complete, which only happens when the user interrupts it (e.g., with Ctrl+C).

*   **\`get_historical_logs(name, lines)\`**: This function retrieves a fixed number of past log entries.
    *   It constructs a \`journalctl --user -u ... -n ...\` command, where \`-n\` specifies the number of lines to fetch.
    *   It uses \`subprocess.run\` to execute the command and capture its output.
    *   It returns the captured log text as a string.

**Interaction with Other Files:**
*   **Used by**: \`src/cli.py\`. The \`logs\` command delegates directly to the functions in this module based on whether the \`--follow\` flag is present.
*   **Uses**: \`src/systemd_manager.py\` to get the correctly formatted service name.
*   **Interacts with**: The system's \`journalctl\` command to read from the systemd journal.

**Overall Role:**
This module neatly encapsulates all the logic related to log retrieval. By creating this abstraction, the main CLI script doesn't need to know the specific command-line arguments for \`journalctl\`. This separation of concerns makes the code cleaner and easier to maintain.`
        },
        {
            type: 'file',
            name: 'client_manager.py',
            language: 'python',
            content: `# src/client_manager.py
import subprocess
import os
import signal
import shlex
import time
from pathlib import Path
from . import config_manager
from .exceptions import ClientError, ConfigError

CLIENT_STATE_DIR = Path.home() / ".local" / "state" / "mirror_clients"
CLIENT_STATE_DIR.mkdir(parents=True, exist_ok=True)

def _get_pid_file_path(name: str) -> Path:
    return CLIENT_STATE_DIR / f"{name}.pid"

def _is_running(pid: int) -> bool:
    """Check if a process with a given PID is running."""
    try:
        os.kill(pid, 0)
    except OSError:
        return False
    else:
        return True

def connect_client(name: str):
    """Connects a local client to a running instance."""
    pid_file = _get_pid_file_path(name)
    if pid_file.exists():
        try:
            pid = int(pid_file.read_text())
            if _is_running(pid):
                raise ClientError(f"Client for '{name}' appears to be already running with PID {pid}.")
        except (ValueError, FileNotFoundError):
            pass # Stale PID file, we can overwrite it

    try:
        config = config_manager.load_instance_config(name)
    except ConfigError as e:
        raise ClientError(f"Could not load config for '{name}': {e}") from e

    mode = config.get("MODE")
    cmd_str = None

    if mode == "ffmpeg_srt":
        ip = config.get("SRT_DEST_IP", "127.0.0.1")
        port = config.get("SRT_DEST_PORT", "9999")
        passphrase = config.get("SRT_PASSPHRASE", "secret")
        cmd_str = f"ffplay -fs -i srt://{ip}:{port}?passphrase={passphrase}&mode=listener"
    elif mode in ["xpra_desktop", "xpra_app"]:
        port = config.get("XPRA_PORT", "14500")
        cmd_str = f"xpra attach --fullscreen tcp://127.0.0.1:{port}"
    else:
        raise ClientError(f"Unsupported mode '{mode}' for client connection.")

    try:
        cmd_list = shlex.split(cmd_str)
        proc = subprocess.Popen(cmd_list, preexec_fn=os.setsid)
        pid_file.write_text(str(proc.pid))
        print(f"Client for '{name}' started with PID {proc.pid}. It may take a moment to connect.")
        print(f"Command: {cmd_str}")
    except FileNotFoundError:
        client_name = 'ffplay' if mode == 'ffmpeg_srt' else 'xpra'
        raise ClientError(f"Client executable not found. Is {client_name} installed?")
    except Exception as e:
        raise ClientError(f"Failed to start client: {e}") from e


def detach_client(name: str):
    """Detaches (stops) a running local client."""
    pid_file = _get_pid_file_path(name)
    if not pid_file.exists():
        raise ClientError(f"No running client found for instance '{name}'. (No PID file)")

    try:
        pid = int(pid_file.read_text())
        if not _is_running(pid):
            pid_file.unlink() # Clean up stale PID file
            raise ClientError(f"No running client found for '{name}'. (Stale PID {pid})")
        
        pgid = os.getpgid(pid)
        os.killpg(pgid, signal.SIGTERM)
        
        time.sleep(1)
        if _is_running(pid):
            time.sleep(2)
            if _is_running(pid):
                os.killpg(pgid, signal.SIGKILL)
    except (ValueError, FileNotFoundError):
        raise ClientError(f"Could not read PID file for '{name}'.")
    except ProcessLookupError:
        pass # Process was already gone
    except Exception as e:
        raise ClientError(f"Error detaching client for '{name}': {e}") from e
    finally:
        if pid_file.exists():
            pid_file.unlink()`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/client_manager.py

**Primary Purpose:**
This module is responsible for managing the lifecycle of local client processes (e.g., \`ffplay\`, \`xpra\`) that are used to view the mirrors. It handles starting ("connecting") and stopping ("detaching") these clients.

**Key Features & Logic:**

*   **PID File Management**: The module uses PID (Process ID) files stored in \`~/.local/state/mirror_clients/\` to keep track of running clients.
    *   When a client is started, its process ID is written to a file named after the instance (e.g., \`my-stream.pid\`).
    *   This allows the \`detach\` function to know which process to terminate, and it helps prevent multiple clients from being launched for the same instance.
    *   The logic includes checks for "stale" PID files (where the file exists but the process doesn't) to keep itself clean.

*   **\`connect_client(name)\`**:
    *   Reads the instance's \`.env\` file using the \`config_manager\` to get the necessary connection parameters (IP, port, etc.).
    *   Constructs the appropriate client command string (\`ffplay ...\` or \`xpra attach ...\`) based on the instance mode.
    *   Uses \`shlex.split()\` to securely parse the command string into a list for the subprocess call, preventing shell injection vulnerabilities.
    *   Launches the client process using \`subprocess.Popen\` and stores its PID.

*   **\`detach_client(name)\`**:
    *   Reads the PID from the corresponding PID file.
    *   Uses \`os.killpg\` to send a \`SIGTERM\` signal to the entire process group, ensuring a clean shutdown. It includes a fallback to \`SIGKILL\` if the process doesn't terminate gracefully.
    *   Deletes the PID file after the process has been stopped.

**Interaction with Other Files:**
*   **Used by**: \`src/cli.py\`. The \`connect\` and \`detach\` commands delegate their logic entirely to this module.
*   **Uses**: \`src/config_manager.py\` to read instance configurations.
*   **Uses**: \`src/exceptions.py\` to raise \`ClientError\` for any issues.

**Overall Role:**
The \`client_manager\` provides a robust and reliable way to handle external client processes. By using PID files and proper process group management, it ensures that clients can be started and stopped cleanly, preventing orphaned processes and providing a good user experience.`
        },
        {
            type: 'file',
            name: 'exceptions.py',
            language: 'python',
            content: `# src/exceptions.py

class MirrorError(Exception):
    """Base exception for all custom errors in the Mirror Toolkit."""
    pass

class ConfigError(MirrorError):
    """Raised for configuration-related errors."""
    pass

class SystemdError(MirrorError):
    """Raised for errors related to systemd operations."""
    pass

class ClientError(MirrorError):
    """Raised for errors related to client connection/disconnection."""
    pass
`,
            // FIX: Escaped backticks in template literal
            explanation: `### AI-Powered Explanation: src/exceptions.py

**Primary Purpose:**
This file defines a set of custom exception classes for the application. Using custom exceptions, instead of generic ones like \`ValueError\` or \`Exception\`, makes the program's error handling more predictable, specific, and easier to debug.

**Key Logic & Workflow:**

1.  **Base Exception (\`MirrorError\`)**:
    *   A base class \`MirrorError\` is defined, which inherits from Python's built-in \`Exception\`.
    *   This class itself is not usually raised directly. Instead, it serves as a common parent for all other custom exceptions in the toolkit.
    *   This is incredibly useful because it allows for a single \`except MirrorError:\` block in the main \`cli.py\` to catch *any* of the specific errors raised by the various manager modules, simplifying the top-level error handling logic.

2.  **Specific Exceptions**:
    *   **\`ConfigError\`**: This is designed to be raised by \`config_manager.py\` for any issue related to \`.env\` files, such as an invalid instance name, a missing file, or a required setting that is not present.
    *   **\`SystemdError\`**: This is raised by \`systemd_manager.py\` whenever a \`systemctl\` subprocess command fails.
    *   **\`ClientError\`**: This would be raised by \`client_manager.py\` for failures related to starting or stopping client applications like \`ffplay\` or \`xpra\`.

**Interaction with Other Files:**
*   **Imported by**: All the manager modules (\`config_manager.py\`, \`systemd_manager.py\`, etc.) so they can \`raise\` these specific exceptions.
*   **Handled by**: The main controller, \`src/cli.py\`, which contains \`try...except\` blocks to catch these exceptions and present a user-friendly error message on the command line.

**Overall Role:**
This file is a cornerstone of the application's robust design. It creates a formal "contract" for how errors are communicated between the different modules. Instead of relying on return codes or generic exceptions, the manager modules can signal specific problems in a way that the user interface (\`cli.py\`) can easily understand and handle gracefully. This separation of error signaling and error handling makes the entire codebase cleaner and more maintainable.`
        }
      ]
    }
  ]
};