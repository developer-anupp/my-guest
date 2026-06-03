from PIL import Image

def normalize_image(input_file, output_path):

    img = Image.open(input_file)

    img = img.convert("RGB")

    img.thumbnail((1600, 1600))

    img.save(output_path)