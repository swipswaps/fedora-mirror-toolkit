// FIX: Replaced placeholder content with a valid data structure for the file system to resolve compilation errors.
import { type Directory } from './types';

export const fileSystemData: Directory = {
  type: 'directory',
  name: 'fedora-mirror-toolkit',
  children: [
    {
      type: 'file',
      name: 'README.md',
      language: 'markdown',
      content: `# Fedora Mirror Toolkit

This project contains a set of scripts and tools for managing a Fedora mirror. It helps in syncing repositories, checking mirror health, and reporting status.

## Features

- **Sync Script:** Efficiently syncs repositories from upstream mirrors.
- **Health Check:** Verifies the integrity and availability of mirrored data.
- **Configuration:** Easy-to-use configuration file for mirror setup.
`,
      explanation: `### What is this file?
This is the main README file for the Fedora Mirror Toolkit project.

### Purpose
Its primary purpose is to provide a high-level overview of the project, its features, and how to get started. It's the first thing a new user or developer will look at to understand what the project is about.

### Key Sections
*   **Project Title:** Clearly states the name of the project.
*   **Description:** A short paragraph explaining the toolkit's function.
*   **Features:** A bulleted list highlighting the key capabilities of the tools included in this project.
`
    },
    {
      type: 'directory',
      name: 'scripts',
      children: [
        {
          type: 'file',
          name: 'sync_mirrors.py',
          language: 'python',
          content: `import os
import subprocess
import logging
from config import MIRROR_CONFIG

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def sync_repo(repo_name, repo_config):
    """Syncs a single repository using rsync."""
    source = repo_config['source_url']
    destination = os.path.join(MIRROR_CONFIG['local_path'], repo_name)
    
    os.makedirs(destination, exist_ok=True)
    
    rsync_cmd = [
        'rsync',
        '-avz',
        '--delete',
        '--exclude=".*"',
        source,
        destination
    ]
    
    logging.info(f"Starting sync for \${repo_name} from \${source}...")
    try:
        subprocess.run(rsync_cmd, check=True, capture_output=True, text=True)
        logging.info(f"Successfully synced \${repo_name}.")
    except subprocess.CalledProcessError as e:
        logging.error(f"Failed to sync \${repo_name}. Error: \${e.stderr}")

def main():
    """Main function to sync all configured repositories."""
    logging.info("Starting Fedora mirror sync process...")
    for repo, config in MIRROR_CONFIG['repositories'].items():
        if config.get('enabled', True):
            sync_repo(repo, config)
    logging.info("Fedora mirror sync process finished.")

if __name__ == "__main__":
    main()
`,
          explanation: `### What is this file?
This is a Python script named \`sync_mirrors.py\`.

### Purpose
The primary purpose of this script is to synchronize a local Fedora package repository with an upstream source. It uses the \`rsync\` command-line utility to efficiently update the local mirror, downloading only the changes.

### How it works
*   **Configuration:** It imports configuration details (like source URLs and local paths) from a separate \`config.py\` file.
*   **Logging:** It sets up basic logging to record its progress and any errors encountered during the sync process.
*   **\`sync_repo\` function:** This function handles the synchronization of a single repository. It constructs and executes an \`rsync\` command with specific options:
    *   \`-a\`: Archive mode (preserves permissions, ownership, etc.).
    *   \`-v\`: Verbose output.
    *   \`-z\`: Compresses file data during the transfer.
    *   \`--delete\`: Deletes files in the destination that no longer exist in the source.
*   **\`main\` function:** This is the entry point of the script. It iterates through all the repositories defined in the configuration and calls \`sync_repo\` for each one that is enabled.
`
        },
        {
          type: 'file',
          name: 'health_check.sh',
          language: 'bash',
          content: `#!/bin/bash

# Simple health check script for the Fedora mirror

LOG_FILE="/var/log/mirror_health.log"
MIRROR_BASE_PATH="/srv/mirrors/fedora"
REPOS=("updates/releases/38/Everything/x86_64/os/" "fedora/releases/38/Everything/x86_64/os/")

echo "Starting health check at $(date)" >> $LOG_FILE

for repo in "\${REPOS[@]}"; do
    REPO_PATH="$MIRROR_BASE_PATH/$repo"
    METADATA_FILE="$REPO_PATH/repodata/repomd.xml"
    
    if [ -f "$METADATA_FILE" ]; then
        echo "OK: Metadata for $repo found." >> $LOG_FILE
        
        # Check if metadata is reasonably fresh (less than 2 days old)
        if find "$METADATA_FILE" -mtime -2 | grep -q '.'; then
            echo "OK: Metadata for $repo is recent." >> $LOG_FILE
        else
            echo "WARNING: Metadata for $repo is older than 2 days." >> $LOG_FILE
        fi
    else
        echo "ERROR: Metadata for $repo NOT found at $METADATA_FILE" >> $LOG_FILE
    fi
done

echo "Health check finished at $(date)" >> $LOG_FILE
echo "---" >> $LOG_FILE
`,
          explanation: `### What is this file?
This is a Bash shell script named \`health_check.sh\`.

### Purpose
This script performs a basic health check on the Fedora mirror to ensure that essential repository metadata files exist and are reasonably up-to-date. This is crucial for verifying the integrity and usability of the mirror.

### How it works
*   **Configuration:** It defines variables for the log file path, the base path of the mirror, and an array of repository paths to check.
*   **Logging:** It appends its output to a log file, including timestamps for when the check starts and finishes.
*   **Looping through Repos:** The script iterates through each repository path defined in the \`REPOS\` array.
*   **Metadata Check:** For each repository, it checks for the existence of the \`repomd.xml\` file, which is a key metadata file for DNF/YUM package managers.
*   **Freshness Check:** If the metadata file exists, it then checks if the file has been modified within the last 2 days (\`-mtime -2\`). This helps ensure the mirror is being updated regularly.
*   **Reporting:** It logs "OK", "WARNING", or "ERROR" messages based on the results of its checks, providing a simple status report in the log file.
`
        }
      ]
    },
    {
        type: 'file',
        name: 'config.py',
        language: 'python',
        content: `"""
Configuration for the Fedora Mirror Toolkit.
"""

MIRROR_CONFIG = {
    "local_path": "/srv/mirrors/fedora",
    "source_protocol": "rsync",
    "repositories": {
        "fedora-38": {
            "enabled": True,
            "source_url": "rsync://rsync.example.com/fedora/releases/38/"
        },
        "updates-38": {
            "enabled": True,
            "source_url": "rsync://rsync.example.com/fedora/updates/38/"
        },
        "epel-8": {
            "enabled": False,
            "source_url": "rsync://rsync.example.com/epel/8/"
        }
    }
}
`,
        explanation: `### What is this file?
This is a Python configuration file named \`config.py\`.

### Purpose
The purpose of this file is to centralize all the configuration settings for the Fedora Mirror Toolkit scripts. Keeping configuration separate from the application logic is a best practice, as it allows users to easily change settings (like paths or URLs) without modifying the core scripts.

### Key Configuration
*   **\`MIRROR_CONFIG\`:** This is a Python dictionary that holds all the configuration parameters.
*   **\`local_path\`:** Specifies the root directory on the local server where the Fedora repositories will be stored.
*   **\`source_protocol\`:** Defines the protocol to be used for syncing (in this case, \`rsync\`).
*   **\`repositories\`:** This is a nested dictionary containing definitions for each repository to be mirrored.
    *   Each key (e.g., \`"fedora-38"\`) is a unique name for the repository.
    *   **\`enabled\`:** A boolean flag to easily turn syncing for a specific repository on or off.
    *   **\`source_url\`:** The full rsync URL of the upstream mirror from which to sync.
`
    }
  ]
};