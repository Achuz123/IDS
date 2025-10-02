try:
    import torch
    print("PyTorch installed")
    print("CUDA available:", torch.cuda.is_available())
    if torch.cuda.is_available():
        print("GPU name:", torch.cuda.get_device_name(0))
except ModuleNotFoundError:
    print("PyTorch not installed")
