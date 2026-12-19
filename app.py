import os
import shutil
import subprocess
import sys
import time
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
URL = "http://localhost:3000"


def find_npm():
    """Find npm executable path cleanly on Windows, macOS, and Linux."""
    candidates = ["npm.cmd", "npm"] if os.name == "nt" else ["npm"]
    for cmd in candidates:
        found = shutil.which(cmd)
        if found:
            return found

    # Common default Windows Node.js install locations (in case PATH wasn't updated)
    if os.name == "nt":
        common_paths = [
            r"C:\Program Files\nodejs\npm.cmd",
            r"C:\Program Files (x86)\nodejs\npm.cmd",
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\nodejs\npm.cmd"),
            os.path.expandvars(r"%APPDATA%\npm\npm.cmd"),
        ]
        for path in common_paths:
            if os.path.exists(path):
                return path
    return None


def check_package_json():
    pkg_path = os.path.join(ROOT, "package.json")
    if not os.path.exists(pkg_path):
        print("Error: package.json nahi mila. app.py ko bhavesh_v6 folder ke andar rakhein.")
        sys.exit(1)


def get_npm_or_exit():
    npm_path = find_npm()
    if not npm_path:
        print("\n" + "=" * 60)
        print("ERROR: Node.js / npm is PC par nahi mila!")
        print("=" * 60)
        print("1. https://nodejs.org se LTS version download karke install karein.")
        print("2. Install hone ke baad yeh Command Prompt band karein aur naya CMD kholein.")
        print("3. Phir dobara run karein: python app.py\n")
        input("Band karne ke liye Enter dabayein...")
        sys.exit(1)
    return npm_path


def install_dependencies(npm_path):
    node_modules = os.path.join(ROOT, "node_modules")
    if not os.path.isdir(node_modules):
        print("Pehli baar setup ho raha hai: npm install chal raha hai...")
        result = subprocess.run([npm_path, "install"], cwd=ROOT, shell=(os.name == "nt"))
        if result.returncode != 0:
            print("Error: npm install fail ho gaya.")
            input("Band karne ke liye Enter dabayein...")
            sys.exit(result.returncode)


def run_server(npm_path):
    print(f"Server start ho raha hai: {URL}")
    print("Band karne ke liye Ctrl + C dabayein.\n")
    process = subprocess.Popen([npm_path, "run", "dev"], cwd=ROOT, shell=(os.name == "nt"))
    time.sleep(3)
    webbrowser.open(URL)
    try:
        process.wait()
    except KeyboardInterrupt:
        print("\nServer band ho raha hai...")
        process.terminate()


if __name__ == "__main__":
    check_package_json()
    npm_path = get_npm_or_exit()
    install_dependencies(npm_path)
    run_server(npm_path)
