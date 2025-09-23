import os
import subprocess
import sys

# Function to create and activate the virtual environment
def create_virtualenv(venv_path):
    print(f"Creating virtual environment at {venv_path}...")
    subprocess.check_call([sys.executable, "-m", "venv", venv_path])

# Function to install dependencies from requirements.txt
def install_requirements(venv_path):
    print("Installing dependencies from requirements.txt...")
    # Activate the virtual environment
    if os.name == 'nt':
        activate_script = os.path.join(venv_path, 'Scripts', 'activate')
    else:
        activate_script = os.path.join(venv_path, 'bin', 'activate')

    # Install requirements in the virtual environment
    subprocess.check_call(f"{activate_script} && pip install -r requirements.txt", shell=True)


# Function to run the FastAPI server with uvicorn
def run_ocr_server():
    print("Running the OCR FastAPI server with uvicorn...")
    subprocess.check_call([sys.executable, "-m", "uvicorn", "paddle_ocr:app", "--host", "127.0.0.1", "--port", "8001", "--reload"])

# Main function to run the setup
def main():
    venv_path = "ocr-venv"

    # Step 1: Create virtual environment
    if not os.path.exists(venv_path):
        create_virtualenv(venv_path)


    # Step 4: Install dependencies
    install_requirements(venv_path)

    # Step 5: Run FastAPI server
    run_ocr_server()

if __name__ == "__main__":
    main()
